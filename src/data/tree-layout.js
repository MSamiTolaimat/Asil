/**
 * شجرة أصيل: توليد حتمي (نفس البذرة = نفس الشجرة في كل زيارة).
 * يُنتج الفروع والجذور ومواضع الأوراق المحتملة داخل مربع 800×800.
 * لا يعتمد على React، فيمكن اختباره أو تغيير شكل الشجرة بتبديل البذرة فقط.
 */

export const TREE_SIZE = 800;

// الإطار المعروض فعلاً (قصٌّ للهوامش الفارغة كي تكبر الشجرة على الجوال)
export const TREE_VIEW = { x: 60, y: 95, w: 680, h: 595 };

// كثافة الأوراق: أصغر/أكبر مسافة بين ورقتين (بوحدات المربع).
// قلّة الرسائل → مسافة واسعة وأوراق كبيرة، وكثرتها → تضيق المسافة وتصغر الأوراق تلقائياً.
export const MIN_LEAF_GAP = 7;
export const MAX_LEAF_GAP = 42;

const BASE_X = TREE_SIZE / 2;
const GROUND_Y = 650;
const MAX_DEPTH = 5;
const MIN_SPOT_GAP = 42; // (قديم) مواضع الأوراق الثابتة؛ التوزيع الفعلي صار عبر pool

// طول الفرع وسُمكه بحسب العمق (0 = الجذع)
const LENGTHS = [165, 125, 92, 68, 50, 36];
const WIDTHS = [17, 9.5, 5.4, 3.1, 1.8, 1.1];

function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n) => Math.round(n * 10) / 10;
const clampAngle = (a) => Math.max(-1.4, Math.min(1.4, a));

export function buildTree(seed = 11) {
  const rand = mulberry32(seed);
  const branches = [];
  const candidates = [];
  const segs = []; // مقاطع الفروع الدقيقة، لبناء مجمّع المواضع الكثيف
  function grow(x, y, angle, depth) {
    const len = LENGTHS[depth] * (0.9 + rand() * 0.2);
    const bend = (rand() - 0.5) * 0.45;
    const x2 = x + Math.sin(angle + bend) * len;
    const y2 = y - Math.cos(angle + bend) * len;
    const cx = x + Math.sin(angle - bend * 0.6) * len * 0.55;
    const cy = y - Math.cos(angle - bend * 0.6) * len * 0.55;

    branches.push({
      d: `M${r1(x)} ${r1(y)}Q${r1(cx)} ${r1(cy)} ${r1(x2)} ${r1(y2)}`,
      w: WIDTHS[depth],
      depth,
    });

    if (depth >= 2) {
      segs.push({
        x,
        y,
        cx,
        cy,
        x2,
        y2,
        len,
        depth,
        deg: ((angle + bend) * 180) / Math.PI,
      });
    }

    // نقاط محتملة للأوراق على الفروع الدقيقة (نقطة على المنحنى التربيعي)
    if (depth >= 2) {
      for (const t of [0.5, 0.8, 1]) {
        const u = 1 - t;
        candidates.push({
          x: u * u * x + 2 * u * t * cx + t * t * x2,
          y: u * u * y + 2 * u * t * cy + t * t * y2,
          deg: ((angle + bend) * 180) / Math.PI,
        });
      }
    }

    if (depth >= MAX_DEPTH) return;
    const offsets =
      depth === 0
        ? [-0.8, 0.05, 0.8]
        : rand() < 0.45
          ? [-0.65, 0, 0.65]
          : [-0.5, 0.5];
    for (const off of offsets) {
      const jitter = (rand() - 0.5) * 0.3;
      grow(x2, y2, clampAngle(angle + bend + off + jitter), depth + 1);
    }
  }

  grow(BASE_X, GROUND_Y, 0, 0);

  // اختيار مواضع الأوراق: عشوائي حتمي مع حدّ أدنى للمسافة بين الورقتين
  const shuffled = candidates
    .map((c) => ({ c, k: rand() }))
    .sort((a, b) => a.k - b.k)
    .map((o) => o.c);
  const spots = [];
  for (const c of shuffled) {
    if (spots.every((s) => Math.hypot(s.x - c.x, s.y - c.y) >= MIN_SPOT_GAP)) {
      spots.push({
        x: r1(c.x),
        y: r1(c.y),
        // الورقة المرسومة تتجه إلى أعلى اليمين (45°)، فنطرحها ثم نضيف ميلاً بسيطاً
        rot: Math.round(c.deg - 45 + (rand() - 0.5) * 40),
      });
    }
  }
  spots.sort((a, b) => a.y - b.y); // من القمة إلى الأسفل

  // جذع عضوي دقيق: قاعدة مقعّرة تلتحم بالقوس الأرضي، وتفرّعات علوية مندمجة، وخطوط نحت دقيقة
  const trunk = buildTrunkData(branches, GROUND_Y);

  // مجمّع مواضع كثيف (بمولّد أرقام مستقل كي لا يتغيّر شكل الفروع القائم)
  const pool = buildPool(segs, seed + 97);

  return {
    size: TREE_SIZE,
    ground: GROUND_Y,
    baseX: BASE_X,
    trunk,
    branches,
    roots: [],
    spots,
    pool,
  };
}

/** تحويل منحنى تربيعي إلى شريط مملوء يبدأ بسماكة w0 وينتهي بسماكة w1 */
function taperedRibbon(x0, y0, cx, cy, x1, y1, w0, w1, steps = 14) {
  const left = [];
  const right = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    const px = u * u * x0 + 2 * u * t * cx + t * t * x1;
    const py = u * u * y0 + 2 * u * t * cy + t * t * y1;
    const tx = 2 * u * (cx - x0) + 2 * t * (x1 - cx);
    const ty = 2 * u * (cy - y0) + 2 * t * (y1 - cy);
    const mag = Math.hypot(tx, ty) || 1;
    const nx = -ty / mag;
    const ny = tx / mag;
    const hw = (w0 + (w1 - w0) * Math.pow(t, 0.85)) * 0.5;
    left.push(`${r1(px + nx * hw)} ${r1(py + ny * hw)}`);
    right.push(`${r1(px - nx * hw)} ${r1(py - ny * hw)}`);
  }
  return `M${left.join("L")}L${right.reverse().join("L")}Z`;
}

const parseQuad = (d) => {
  const m = d?.match(
    /M([\d.-]+) ([\d.-]+)Q([\d.-]+) ([\d.-]+) ([\d.-]+) ([\d.-]+)/,
  );
  return m
    ? {
        x0: Number(m[1]),
        y0: Number(m[2]),
        cx: Number(m[3]),
        cy: Number(m[4]),
        x1: Number(m[5]),
        y1: Number(m[6]),
      }
    : null;
};

/** حساب ارتفاع القوس الأرضي عند أي إحداثي x كي تستقر قاعدة الجذع عليه بدقة */
const groundYAt = (x, baseX, groundY) => {
  const u = (x - baseX) / 270;
  return groundY + 12 * u * u;
};

/** بناء الجذع الدقيق: جسم متدرّج، أكتاف اندماج مع الفروع الرئيسية، وخطوط نحت خفيفة */
function buildTrunkData(branches, groundY) {
  const q = parseQuad(branches[0]?.d);
  if (!q) return { path: "", collars: [], lines: [] };

  const { x0, y0, cx, cy, x1, y1 } = q;
  const steps = 28;
  const left = [];
  const right = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    const px = u * u * x0 + 2 * u * t * cx + t * t * x1;
    const py = u * u * y0 + 2 * u * t * cy + t * t * y1;
    const tx = 2 * u * (cx - x0) + 2 * t * (x1 - cx);
    const ty = 2 * u * (cy - y0) + 2 * t * (y1 - cy);
    const mag = Math.hypot(tx, ty) || 1;
    const nx = -ty / mag;
    const ny = tx / mag;

    // قاعدة مقعّرة تنبسط برشاقة على الأرض + خصر متوازن + اتّساع لطيف عند التفرّع
    const baseFlare = 27.5 * Math.pow(1 - t, 3.6);
    const bodyTaper = 3.2 * (1 - t);
    const crownFlare = 2.6 * Math.pow(t, 4.2);
    const halfW = 6.9 + baseFlare + bodyTaper + crownFlare;

    // عدم تناظر عضوي دقيق جداً يجعل الجذع يبدو مرسوماً باليد لا آلياً
    const organicL = 1 + 0.04 * Math.sin(t * Math.PI * 1.4);
    const organicR = 1 - 0.03 * Math.sin(t * Math.PI * 1.8);

    const lx = px + nx * halfW * organicL;
    const rx = px - nx * halfW * organicR;
    // لصق أسفل القاعدة مباشرة على انحناء الخط الأرضي
    const ly = i === 0 ? groundYAt(lx, x0, groundY) + 0.6 : py + ny * halfW * organicL;
    const ry = i === 0 ? groundYAt(rx, x0, groundY) + 0.6 : py - ny * halfW * organicR;

    left.push(`${r1(lx)} ${r1(ly)}`);
    right.push(`${r1(rx)} ${r1(ry)}`);
  }

  // قوس علوي لطيف عند التقاء التفرّع + قوس سفلي مطابق لخط الأرض
  const path = `M${left.join("L")}Q${r1(x1)} ${r1(y1 - 4.5)} ${right[right.length - 1]}L${right.slice(0, -1).reverse().join("L")}Q${r1(x0)} ${r1(groundY + 1.2)} ${left[0]}Z`;

  // أكتاف اندماج (Collars) تجعل الفروع الرئيسية الثلاثة تنساب من الجذع بلا أي درجة أو انقطاع
  const collars = branches
    .filter((b) => b.depth === 1)
    .map((b) => {
      const bq = parseQuad(b.d);
      if (!bq) return "";
      const splitT = 0.42;
      const u = 1 - splitT;
      // نقطة نهاية الجزء المندمج على نفس منحنى الفرع (de Casteljau)
      const qx = u * bq.x0 + splitT * bq.cx;
      const qy = u * bq.y0 + splitT * bq.cy;
      const rx = u * u * bq.x0 + 2 * u * splitT * bq.cx + splitT * splitT * bq.x1;
      const ry = u * u * bq.y0 + 2 * u * splitT * bq.cy + splitT * splitT * bq.y1;
      return taperedRibbon(bq.x0, bq.y0 + 4, qx, qy, rx, ry, 14.2, b.w, 12);
    })
    .filter(Boolean);

  // خطوط نحت داخلية دقيقة تمنح الجذع عمقاً ودفئاً
  const makeGrainLine = (offsetRatio, tStart, tEnd, kind) => {
    const pts = [];
    const n = 12;
    for (let i = 0; i <= n; i++) {
      const t = tStart + (tEnd - tStart) * (i / n);
      const u = 1 - t;
      const px = u * u * x0 + 2 * u * t * cx + t * t * x1;
      const py = u * u * y0 + 2 * u * t * cy + t * t * y1;
      const tx = 2 * u * (cx - x0) + 2 * t * (x1 - cx);
      const ty = 2 * u * (cy - y0) + 2 * t * (y1 - cy);
      const mag = Math.hypot(tx, ty) || 1;
      const nx = -ty / mag;
      const ny = tx / mag;
      const halfW = 6.9 + 27.5 * Math.pow(1 - t, 3.6) + 3.2 * (1 - t);
      const off = halfW * offsetRatio;
      pts.push(`${r1(px + nx * off)} ${r1(py + ny * off)}`);
    }
    return { d: `M${pts.join("L")}`, kind };
  };

  const lines = [
    makeGrainLine(-0.56, 0.06, 0.9, "highlight"),
    makeGrainLine(0.18, 0.08, 0.78, "crease"),
    makeGrainLine(0.55, 0.05, 0.62, "shade"),
  ];

  return { path, collars, lines };
}

/**
 * مجمّع المواضع: نقاط على الفروع الدقيقة + نقاط متناثرة حولها كالمظلّة،
 * بحيث تتّسع الشجرة لمئات الأوراق دون أن تتغير فروعها.
 */
function buildPool(segs, seed) {
  const rand = mulberry32(seed);
  const pts = [];
  for (const sg of segs) {
    const steps = Math.max(3, Math.round(sg.len / 7));
    for (let k = 1; k <= steps; k++) {
      const t = k / steps;
      const u = 1 - t;
      const bx = u * u * sg.x + 2 * u * t * sg.cx + t * t * sg.x2;
      const by = u * u * sg.y + 2 * u * t * sg.cy + t * t * sg.y2;
      pts.push({ x: bx, y: by, deg: sg.deg });
      if (sg.depth >= 3) {
        const R = sg.depth >= 4 ? 30 : 18;
        for (let j = 0; j < 3; j++) {
          const a = rand() * Math.PI * 2;
          const r = Math.sqrt(rand()) * R;
          pts.push({
            x: bx + Math.cos(a) * r,
            y: by + Math.sin(a) * r,
            deg: sg.deg,
          });
        }
      }
    }
  }
  const inView = pts.filter(
    (p) =>
      p.x > TREE_VIEW.x + 12 &&
      p.x < TREE_VIEW.x + TREE_VIEW.w - 12 &&
      p.y > TREE_VIEW.y + 12 &&
      p.y < GROUND_Y - 60,
  );
  return inView
    .map((p) => ({ p, k: rand() }))
    .sort((a, b) => a.k - b.k)
    .map(({ p }) => ({
      x: r1(p.x),
      y: r1(p.y),
      rot: Math.round(p.deg - 45 + (rand() - 0.5) * 40),
    }));
}

export const TREE = buildTree(11);

/** اختيار مواضع بينها مسافة لا تقل عن gap (شبكة تجزئة: زمن خطي تقريباً) */
function pick(pool, gap) {
  const grid = new Map();
  const out = [];
  for (const c of pool) {
    const cx = Math.floor(c.x / gap);
    const cy = Math.floor(c.y / gap);
    let ok = true;
    for (let i = cx - 1; i <= cx + 1 && ok; i++) {
      for (let j = cy - 1; j <= cy + 1; j++) {
        const cell = grid.get(i * 100003 + j);
        if (cell && cell.some((p) => Math.hypot(p.x - c.x, p.y - c.y) < gap)) {
          ok = false;
          break;
        }
      }
    }
    if (ok) {
      out.push(c);
      const key = cx * 100003 + cy;
      if (grid.has(key)) grid.get(key).push(c);
      else grid.set(key, [c]);
    }
  }
  return out;
}

/** أقصى عدد أوراق تتّسع له الشجرة عند أضيق مسافة مسموحة */
TREE.capacity = pick(TREE.pool, MIN_LEAF_GAP).length;

/** حجم الورقة (بوحدات المربع) بحسب المسافة المتاحة بين الأوراق */
export const leafUnits = (gap) => Math.min(33, gap * 0.82);

/**
 * يوزّع n ورقة على الشجرة: يبحث عن أوسع مسافة تتّسع معها n ورقة، فتكبر الأوراق
 * حين تقلّ الرسائل وتصغر حين تكثر. الناتج مرتّب من القمة إلى الأسفل، فتُعطى الرسالة
 * الأحدث (الفهرس 0) أعلى موضع: الشجرة تنمو إلى الأعلى مع الزمن.
 * يعيد أيضاً gap (لحساب حجم الورقة) وبراعم للمواضع الفارغة حين يكون العدد قليلاً.
 */
export function placeLeaves(pool, n) {
  if (n <= 0) return { spots: [], buds: [], gap: MAX_LEAF_GAP };
  let gap = MAX_LEAF_GAP;
  let best = pick(pool, gap);
  if (best.length < n) {
    gap = MIN_LEAF_GAP;
    best = pick(pool, gap);
    if (best.length >= n) {
      let lo = MIN_LEAF_GAP;
      let hi = MAX_LEAF_GAP;
      for (let i = 0; i < 12; i++) {
        const mid = (lo + hi) / 2;
        const p = pick(pool, mid);
        if (p.length >= n) {
          best = p;
          gap = mid;
          lo = mid;
        } else {
          hi = mid;
        }
      }
    }
  }
  const sorted = [...best].sort((a, b) => a.y - b.y);
  const count = Math.min(n, sorted.length);
  const chosen = new Set();
  for (let i = 0; i < count; i++) {
    chosen.add(Math.floor(((i + 0.5) * sorted.length) / count));
  }
  const spots = [];
  const buds = [];
  sorted.forEach((c, idx) => (chosen.has(idx) ? spots.push(c) : buds.push(c)));
  return { spots, buds: buds.slice(0, 40), gap };
}
