/**
 * Content for the "What We Offer" and "Who We Serve" sections.
 * All text here can be edited without touching components.
 *
 * Images: place your files in public/gallery/ and set their path in src, e.g.:
 *   { caption: "حلقة القراءة", src: "/gallery/youth-reading.jpg" }
 * While src is null, a placeholder image is displayed.
 */
import course from "../assets/gallery/course.webp";
import expo from "../assets/gallery/expo.webp";
import football from "../assets/gallery/football.webp";
import meeting from "../assets/gallery/meeting.webp";
import mosque from "../assets/gallery/mosque.webp";

/* Organization goals (shown as chips at the top of the page and in "Our Goals")
   label: short chip text · text: full text · icon: from Icon.jsx */
/* About Us */
export const ABOUT = {
  definition:
    "مسيرةٌ تربويةٌ ومهاريةٌ متكاملة تصنعُ قادةً واعينَ، متقنينَ لأدواتِ عصرِهم، ومؤثّرينَ في نهضةِ مجتمعِهم.",
  /* Meaning of the name "Aseel" as approved by the organization. Leave "" to hide the line. */
  nameMeaning: "",
  /* Aseel's vision: one sentence. Leave "" to hide the card.
     (Default text based on Aseel's goals; edit to match the approved wording) */
  vision:
    "بناء نموذج رائد ومتميز للطالب الجامعي المسلم، عبر بناء شخصية تجمع بين العمق الإيماني، والرسوخ الفكري، مع التركيز على امتلاك المهارات العلمية والقيادية التي تجعل من الطالب قادرًا على المنافسة في سوق العمل والنهوض بالمجتمع.",
  /* Aseel's mission: shown in the "Our Mission" card next to Vision. Leave "" to hide the card. */
  mission:
    "تمكين طلاب أصيل من خلال برنامج متكامل، يستند إلى التأصيل الشرعي والمنهج الوسطي المعتمد على الوحي، يعتمد على الدليل والحوار البناء بعيدًا عن التجاذبات والانحرافات، والتأهيل العملي والبدني، من خلال كادر متخصص وبيئة تفاعلية تدعم التفوق الأكاديمي والمجتمعي.",
};

export const GOALS = [
  { icon: "moon", label: "التزكية والارتباط بالوحي", short: "التزكية والوحي", text: "تحقيق التزكية في نفوس الطلاب وتعزيز ارتباطهم بالوحي." },
  { icon: "compass", label: "فهم الواقع والانتماء للأمة", short: "الواقع والانتماء", text: "تعميق فهم الطالب بواقعه المعاصر، وترسيخ وعيه بحضارة الأمة والانتماء إليها." },
  { icon: "mind", label: "تقويم السلوك وتوازن الشخصية", short: "السلوك والتوازن", text: "تقويم السلوكيات الفردية والمجتمعية للطلاب، وبناء شخصيته بناءً منهجيًا تأصيليًا متوازنًا، وتعزيز تقبل الاختلاف." },
  { icon: "heart", label: "الأخوة والتعايش والمبادرة", short: "الأخوة والمبادرة", text: "غرس روح الأخوة والتعايش بين الشباب وتنمية المبادرة الفاعلة في شخصيتهم، وتعزيز الانتماء والتفاعل المجتمعي." },
  { icon: "growth", label: "التفوق الأكاديمي والعلمي", short: "التفوق العلمي", text: "رفع الكفاءة الأكاديمية والعلمية لدى الشباب، وتحفيزهم على التفوق والإتقان." },
  { icon: "leadwork", label: "القيادة والتفكير وسوق العمل", short: "القيادة وسوق العمل", text: "تمكين الشباب من مهارات القيادة والتفكير، وإطلاق طاقاتهم الإبداعية، ودمجهم بسوق العمل." },
];

/* Program benefits (shown in the "What We Offer" section).
   label: short name · text: full text · icon: from Icon.jsx */
export const BENEFITS = [
  { icon: "moon", label: "برامج شرعية وفكرية", text: "برامج شرعية وفكرية نوعية" },
  { icon: "heart", label: "بناء إيماني وشبابي", text: "بناء إيماني وشبابي محفّز" },
  { icon: "growth", label: "متابعة أكاديمية", text: "المتابعة والتطوير الأكاديمي" },
  { icon: "sport", label: "ترفيه ورياضة", text: "فعاليات ترفيهية ورياضية" },
  { icon: "shield", label: "خدمات مجانية", text: "خدمات مجانية ومتنوعة" },
];

export const AUDIENCES = {
  youth: {
    id: "youth",
    icon: "compass",
    name: "التميز الجامعي",
    who: "للطلبة الجامعيين",
    cardLines: [
      "مكان هادئ تدرس فيه وتنجز مهامك، وبرامج تبني فكرك وجسدك وشخصيتك.",
      "درب واضح بثلاث محطات، تتقدّم فيه بثبات.",
    ],
    title: "ابنِ نفسك،",
    titleAccent: "خطوةً بعد خطوة.",
    lead: "في التميز الجامعي تجد من يشاركك الطريق: برامج تغذّي فكرك وإيمانك، ومتابعة تسندك في دراستك، لتكون أنت الأصيل.",
    tracksHead: { title: "مسارات", accent: "البرنامج" },
    tracks: [
      {
        id: "faith", icon: "quran", title: "الإيماني والتزكوي",
        items: ["رياض الصالحين", "جلسات التزكية", "البرنامج القرآني", "إحياء المناسبات الدينية", "برنامج شهر رمضان المبارك", "الاعتكاف", "دورة التدبر القرآني", "المهارات العملية في الدعوة إلى الله"],
      },
      {
        id: "thought", icon: "library", title: "الفكري والثقافي",
        items: ["المدخل إلى الثقافة الإسلامية", "فقه السيرة النبوية", "التعامل مع الشبهات الفكرية المعاصرة", "تاريخ سوريا السياسي المعاصر", "استضافات علمية", "مشروع واعي"],
      },
      {
        id: "skills", icon: "leadership-compass", title: "المهاري والقيادي",
        items: ["مهارات التفكير", "مهارات إدارة الذات والقيادة", "مهارات ريادة الأعمال"],
      },
      {
        id: "social", icon: "people", title: "الاجتماعي والمبادرات",
        items: ["جلسات شبابية", "دعوة ميدانية", "حملات تطوعية ومبادرات خدمة المجتمع", "إفطارات جماعية", "إحياء المناسبات الاجتماعية", "زيارات ميدانية"],
      },
      {
        id: "academic", icon: "cap", title: "الأكاديمي",
        items: ["جلسات أكاديمية إرشادية", "تفعيل المجموعات الأكاديمية", "دورات ومعسكرات أكاديمية", "التدريب المهني", "زيارة المعارض العلمية", "برنامج اللغة الإنكليزية"],
      },
      {
        id: "activities", icon: "outdoor-activities", title: "الأنشطة والترفيه",
        items: ["نزهات", "دعم تسجيل نوادي اللياقة البدنية", "الألعاب الكروية الأسبوعية", "تدريب ملاكمة", "تدريب القتال", "بطولات رياضية"],
      },
    ],
    gallery: [
      { caption: "لقاء طلاب أصيل", src: meeting },
      { caption: "محاضرة في المسجد", src: mosque },
      { caption: "لقاء تدريبي", src: course },
      { caption: "معرض High Tech", src: expo },
      { caption: "مباراة كرة القدم", src: football },
    ],
    /* Sample stats (placeholder numbers) shown at the top of the audience page; replace with real figures */
    stats: [
      { value: 250, suffix: "+", label: "إجمالي الطلاب" },
      { value: 96, suffix: "+", label: "عدد المحاضرات" },
      { value: 48, suffix: "+", label: "عدد الفعاليات" },
    ],
    highlights: ["برامج شرعية وفكرية نوعية", "متابعة وتطوير أكاديمي", "فعاليات ترفيهية ورياضية"],
    heroCaption: "صورة المكان",
    notes: null,
  },
};

export const AUDIENCE_KEYS = Object.keys(AUDIENCES);

/* Stats shown beneath the hero section. The first three numbers are computed automatically from the data above.
   Add extra numbers in STATS_EXTRA as { value: 120, suffix: "+", label: "طالب وطالبة" } */
const countItems = (a) => a.tracks.reduce((n, t) => n + (t.items?.length ?? 0), 0);
export const STATS_EXTRA = [];
export const STATS = [
  { value: AUDIENCES.youth.tracks.length, label: "مسارات البرنامج" },
  { value: GOALS.length, label: "أهداف عامة" },
  { value: AUDIENCE_KEYS.reduce((n, k) => n + countItems(AUDIENCES[k]), 0), label: "برنامج ونشاط" },
  ...STATS_EXTRA,
];
