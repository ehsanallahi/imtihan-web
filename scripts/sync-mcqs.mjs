// Pulls the live Punjab content pack (world-readable in Cloud Storage, the same
// file the app downloads) and writes a sample of it to content/mcqs.json for the
// free MCQ pages. Run from the project root, then commit the result:
//
//   npm run sync-mcqs
//
// The site never reads Cloud Storage while building, so a deploy can't fail or
// change content on its own: the pages only change when this is run.
import fs from "node:fs";

const BUCKET = "imtihan-mobile-app.firebasestorage.app";
const BOARD = "punjab";
const PER_CHAPTER = 10;
const MIN_PER_CHAPTER = 5; // thinner chapters are left out: a page of one question helps no one
const SUBJECT_ORDER = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Computer Science and Entrepreneurship",
  "English",
  "Urdu",
  "Islamiat",
  "Pakistan Studies",
];

const fileUrl = (path) => `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/${encodeURIComponent(path)}?alt=media`;

async function getJson(path) {
  const res = await fetch(fileUrl(path));
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
}

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60)
    .replace(/-$/, "");

// Stable pseudo-random order, so re-running on the same pack picks the same questions.
function hash(text) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  return h;
}

/** Up to PER_CHAPTER questions, taken in turn from each topic so the whole chapter is covered. */
function sample(questions, topics) {
  const byTopic = topics
    .map((t) => questions.filter((q) => q.topicId === t.id).sort((a, b) => hash(a.id) - hash(b.id)))
    .filter((list) => list.length);
  const picked = [];
  for (let round = 0; picked.length < PER_CHAPTER; round++) {
    let added = false;
    for (const list of byTopic) {
      if (picked.length === PER_CHAPTER) break;
      if (list[round]) {
        picked.push(list[round]);
        added = true;
      }
    }
    if (!added) break;
  }
  return picked;
}

const manifest = await getJson(`content-packs/${BOARD}/latest.json`);
const pack = await getJson(manifest.path);
console.log(`Pack ${manifest.version}: ${pack.questions.length} questions`);

const classes = [];
for (const classStage of ["9th", "10th"]) {
  const subjects = [];
  for (const subject of pack.curriculumTree.filter((s) => s.classStage === classStage)) {
    const subjectQuestions = pack.questions.filter((q) => q.subjectId === subject.id && q.verified);
    const usedSlugs = new Set();
    const chapters = [];
    for (const chapter of [...(subject.chapters || [])].sort((a, b) => a.number - b.number)) {
      const topics = chapter.topics || [];
      const topicIds = new Set(topics.map((t) => t.id));
      const chapterQuestions = subjectQuestions.filter((q) => topicIds.has(q.topicId));
      if (chapterQuestions.length < MIN_PER_CHAPTER) continue;

      let slug = `chapter-${chapter.number}-${slugify(chapter.title.en)}`.replace(/-$/, "");
      while (usedSlugs.has(slug)) slug += "-2";
      usedSlugs.add(slug);

      chapters.push({
        slug,
        number: chapter.number,
        title: chapter.title,
        total: chapterQuestions.length,
        questions: sample(chapterQuestions, topics).map((q) => ({
          id: q.id,
          stem: q.stem,
          options: q.options.map((o) => o.text),
          correct: q.options.findIndex((o) => o.id === q.correctOption),
          explanation: q.explanation,
        })),
      });
    }
    if (chapters.length) subjects.push({ slug: slugify(subject.title.en), title: subject.title, chapters });
  }
  const rank = (s) => {
    const i = SUBJECT_ORDER.indexOf(s.title.en);
    return i < 0 ? SUBJECT_ORDER.length : i;
  };
  subjects.sort((a, b) => rank(a) - rank(b) || a.title.en.localeCompare(b.title.en));
  classes.push({ slug: classStage === "9th" ? "class-9" : "class-10", classStage, subjects });
}

for (const c of classes)
  for (const s of c.subjects)
    for (const ch of s.chapters) {
      if (ch.questions.some((q) => q.correct < 0)) throw new Error(`${ch.slug}: answer not among the options`);
    }

const out = { board: BOARD, version: manifest.version, syncedAt: new Date().toISOString().slice(0, 10), classes };
fs.writeFileSync("content/mcqs.json", JSON.stringify(out) + "\n");

const chapters = classes.flatMap((c) => c.subjects.flatMap((s) => s.chapters));
console.log(
  `Wrote content/mcqs.json: ${classes.map((c) => `${c.slug} ${c.subjects.length} subjects`).join(", ")}, ` +
    `${chapters.length} chapters, ${chapters.reduce((n, c) => n + c.questions.length, 0)} questions`,
);
