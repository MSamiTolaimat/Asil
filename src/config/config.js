/**
 * Site configuration editable without touching the rest of the code.
 *
 * USE_SAMPLE_WHEN_EMPTY: when URLs are left empty, sample data is shown for preview.
 * Set to false before final deployment.
 */
export const USE_SAMPLE_WHEN_EMPTY = false;

/* =====================================================
   Aseel Board (Thanks Tree)
   =====================================================
 * THANKS_CSV_URL: URL of the "الشكر_المنشور" sheet after publishing it as CSV.
 *
 * One-time setup (after setting up the sheet and script described below):
 *  1) Add a sheet named "الشكر_المنشور" with the first row:
 *       الاسم | الرسالة | الوسم | موافق
 *  2) Put this formula in cell A2:
 *       =IFERROR(FILTER('الإجابات'!B2:E; 'الإجابات'!E2:E="نعم"); "")
 *     (If you get a syntax error, replace the semicolon with a comma.)
 *  3) File -> Share -> Publish to web -> select only the "الشكر_المنشور" sheet -> CSV -> copy the link.
 *
 * Important: never publish the "الإجابات" sheet, as it contains unapproved messages.
 * For safety, the site ignores any row without "نعم" in the "موافق" column, even if the wrong sheet is published.
 *
 * When left empty, sample messages are shown if USE_SAMPLE_WHEN_EMPTY = true.
 */
// <- Paste the CSV URL between the quotes
export const THANKS_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSNqL3XweEFVV4FjCRUrRwO6lsdlwDNrjvsuB3MNLLPt_SKZB9s89nTJMe-nqZIbXiaZQoI8y8waSYD/pub?gid=1555049518&single=true&output=csv";

/* -----------------------------------------------------
 * THANKS_FORM_ENDPOINT: Web app URL (Google Apps Script) that receives
 * submissions from the "Write your leaf" modal (name and reason) and appends a row to the "الإجابات" sheet.
 *
 * One-time setup (from desktop):
 *  1) Create a new Google Sheet and name its first tab "الإجابات".
 *     In row 1 write: الطابع الزمني | الاسم | الرسالة | الوسم | موافق
 *  2) From the sheet: Extensions -> Apps Script. Clear existing code and paste:
 *
 *     function doPost(e) {
 *       var p = e.parameter || {};
 *       if (p.website) return ok_(); // honeypot trap
 *       var name = safe_(p.name, 40);
 *       var text = safe_(p.text, 140);
 *       if (!name || !text) return ok_();
 *
 *       var lock = LockService.getScriptLock();
 *       lock.waitLock(10000);
 *       SpreadsheetApp.getActive().getSheetByName("الإجابات")
 *         .appendRow([new Date(), name, text, "", ""]); // "موافق" stays empty for moderator review
 *       lock.releaseLock();
 *       return ok_();
 *     }
 *
 *     // Prevents user input from being executed as a spreadsheet formula
 *     function safe_(value, max) {
 *       var s = String(value || "").trim().slice(0, max);
 *       return /^[=+\-@]/.test(s) ? "'" + s : s;
 *     }
 *
 *     function ok_() {
 *       return ContentService.createTextOutput("ok");
 *     }
 *
 *  3) Deploy -> New deployment -> Type: Web app.
 *       Execute as: Me   ·   Who has access: Anyone
 *     Click Deploy, approve permissions, and copy the Web app URL.
 *  4) Paste it here. Then complete the "الشكر_المنشور" steps above ("الإجابات" is the source sheet).
 *     If you change the script later, deploy a "New version" or the URL will keep running the old code.
 *
 * When left empty: the modal runs in demo mode (nothing is sent) if USE_SAMPLE_WHEN_EMPTY = true.
 */
// <- Paste the Web app URL (ending with /exec) between the quotes
export const THANKS_FORM_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbxgfrSN-3HUIyRErqxvsFuKHScEXxj1c8DQusEibTFkciEv5i593KP_axqkKwmild7L/exec";

/** Optional Google Form URL used when the submission endpoint is empty. */
export const THANKS_FORM_FALLBACK_URL = "";

/** Maximum character length for the thank-you message in the modal. */
export const THANKS_TEXT_MAX = 140;

/** Prefix prepended to every message. Leave "" if the student writes the full sentence. */
export const THANKS_LEAD = "";

/** Maximum number of leaves shown on the tree (the rest remain accessible via prev/next). */
export const THANKS_MAX_LEAVES = 5;

/** Aseel's note to its students: shown beneath the thanks board. Edit in the center's voice. */
export const CENTER_THANKS =
  "شكراً لأنكم جعلتم هذا المكان بيتاً حقيقياً: بحضوركم وهدوئكم واحترامكم لبعضكم. أنتم من يصنع أصيل كل يوم.";

/* =====================================================
   "Contact Us" Section
   =====================================================
 * Any empty field is automatically hidden from the section.
 *
 * CONTACT.phone       Phone number in international format (e.g. "+963912345678")
 * CONTACT.whatsapp    WhatsApp number, digits only without + (e.g. "963912345678")
 * CONTACT.email       Email address
 * CONTACT.address     Physical address text
 * CONTACT.mapUrl      Google Maps location URL ("Open map" button)
 * CONTACT.mapEmbedUrl Embed URL: Google Maps -> Share -> Embed a map -> copy the src value
 * CONTACT.hours       Opening hours: array of { days, time }
 *
 * CONTACT_FORM_ENDPOINT: Endpoint that receives form messages (e.g. Formspree) for direct submission.
 *   If left empty: opens WhatsApp with a pre-filled message, or falls back to email if no WhatsApp is set.
 *
 * Note: The form is for inquiries only, not for membership applications.
 */
export const CONTACT = {
  phone: "+963935357107",
  whatsapp: "963935357107",
  email: "asilmgmt@gmail.com",
  address: "حمص - جورة الشياح - بجانب بناء ابن خلدون",
  mapUrl: "https://maps.app.goo.gl/83F7mvEp9GsZYSdJA",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=34.733853,36.710688&z=16&output=embed&hl=ar",
  hours: [
    { days: "السبت – الخميس", time: "٨ صباحاً – ١١ مساءً" },
    { days: "الجمعة", time: "بعد صلاة الجمعة – ١١ مساءً" },
  ],
};

export const CONTACT_FORM_ENDPOINT = "";

/* =====================================================
   "From Aseel's Days" Section (Gallery Photos)
   =====================================================
 * GALLERY_CSV_URL: URL of a Google Sheet published as CSV with first row:
 *       العنوان | التاريخ | الرابط
 * Each row is a photo, and "الرابط" is a direct https image URL. The last row appears first.
 * When left empty, the bundled site photos (data/gallery-data.js) are displayed.
 */
export const GALLERY_CSV_URL = "";
