// Facts the whole site reads. Change them here, not in the pages.

export const SITE_URL = "https://imtihan.app";
export const SUPPORT_EMAIL = "support.imtihan@gmail.com";
export const COMPANY = "Ravi Stack";

// Android package name, from android/app/build.gradle in the app repo.
export const ANDROID_PACKAGE = "app.imtihan";

// The app is in closed testing, so there is no public listing yet and the buttons
// invite people to /testers. When it is public, set this to true: every button
// becomes a Play Store link and /download starts redirecting.
export const APP_IS_PUBLIC = false;

// Closed test (see /testers): joining the group makes an account eligible, the
// opt-in link turns testing on for it.
export const TESTERS_GROUP_URL = "https://groups.google.com/g/imtihan-app";
export const TESTERS_OPT_IN_URL = `https://play.google.com/apps/testing/${ANDROID_PACKAGE}`;

/** Play Store link. `referrer` (e.g. "partner=KIPS-LHR") reaches the app's install referrer. */
export function playStoreUrl(referrer) {
  const url = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}`;
  return referrer ? `${url}&referrer=${encodeURIComponent(referrer)}` : url;
}

// Boards the app lists, and the classes with published questions. Keep in step
// with kPublishedContent in the app (features/curriculum/domain/content_availability.dart).
export const BOARDS = [
  { id: "punjab", en: "Punjab Board", ur: "پنجاب بورڈ", live: ["9th", "10th"] },
  { id: "federal", en: "Federal Board", ur: "فیڈرل بورڈ", live: [] },
  { id: "sindh", en: "Sindh Board", ur: "سندھ بورڈ", live: [] },
  { id: "kpk", en: "KPK Board", ur: "خیبر پختونخوا بورڈ", live: [] },
  { id: "balochistan", en: "Balochistan Board", ur: "بلوچستان بورڈ", live: [] },
  { id: "ajk", en: "AJK Board", ur: "آزاد کشمیر بورڈ", live: [] },
];

// Official board websites for /results. Each address was checked to load and to
// be the board's own site (December 2026). We only link out: results are never
// fetched or stored here. Most boards post the result link on their home page on
// result day; `url` points to the result page itself where the board has one.
// Not listed because their sites did not respond when checked: Sukkur,
// Mirpurkhas, Bannu. Add them once confirmed.
export const RESULT_BOARDS = [
  {
    province: { en: "Punjab", ur: "پنجاب" },
    boards: [
      { en: "Lahore", ur: "لاہور", url: "https://result.biselahore.com" },
      { en: "Gujranwala", ur: "گوجرانوالہ", url: "https://www.bisegrw.edu.pk" },
      { en: "Faisalabad", ur: "فیصل آباد", url: "https://www.bisefsd.edu.pk" },
      { en: "Multan", ur: "ملتان", url: "https://web.bisemultan.edu.pk" },
      { en: "Rawalpindi", ur: "راولپنڈی", url: "https://www.biserawalpindi.edu.pk" },
      { en: "Sargodha", ur: "سرگودھا", url: "https://www.bisesargodha.edu.pk" },
      { en: "Sahiwal", ur: "ساہیوال", url: "https://www.bisesahiwal.edu.pk" },
      { en: "Bahawalpur", ur: "بہاولپور", url: "https://bisebwp.edu.pk" },
      { en: "DG Khan", ur: "ڈیرہ غازی خان", url: "https://www.bisedgkhan.edu.pk" },
    ],
  },
  {
    province: { en: "Federal", ur: "وفاقی" },
    boards: [{ en: "Federal Board (FBISE)", ur: "فیڈرل بورڈ", url: "https://www.fbise.edu.pk" }],
  },
  {
    province: { en: "Sindh", ur: "سندھ" },
    boards: [
      { en: "Karachi (BSEK)", ur: "کراچی", url: "https://www.bsek.edu.pk" },
      { en: "Hyderabad", ur: "حیدرآباد", url: "https://biseh.edu.pk" },
      { en: "Larkana", ur: "لاڑکانہ", url: "https://www.biselrk.edu.pk" },
    ],
  },
  {
    province: { en: "Khyber Pakhtunkhwa", ur: "خیبر پختونخوا" },
    boards: [
      { en: "Peshawar", ur: "پشاور", url: "https://www.bisep.edu.pk" },
      { en: "Mardan", ur: "مردان", url: "https://www.bisemdn.edu.pk" },
      { en: "Swat", ur: "سوات", url: "https://bisess.edu.pk" },
      { en: "Abbottabad", ur: "ایبٹ آباد", url: "https://www.biseatd.edu.pk" },
      { en: "Kohat", ur: "کوہاٹ", url: "https://www.bisekt.edu.pk" },
      { en: "DI Khan", ur: "ڈیرہ اسماعیل خان", url: "https://bisedik.edu.pk" },
      { en: "Malakand", ur: "ملاکنڈ", url: "https://www.bisemalakand.edu.pk" },
    ],
  },
  {
    province: { en: "Balochistan", ur: "بلوچستان" },
    boards: [{ en: "Quetta (BBISE)", ur: "کوئٹہ", url: "https://bbise.edu.pk" }],
  },
  {
    province: { en: "Azad Kashmir", ur: "آزاد کشمیر" },
    boards: [{ en: "AJK Board (Mirpur)", ur: "آزاد کشمیر بورڈ", url: "https://ajkbise.net" }],
  },
];

// Result season: set to { en, ur } to show a banner above the home page hero
// linking to /results, e.g. on the day a board announces results. false hides it.
export const RESULT_SEASON = false;
