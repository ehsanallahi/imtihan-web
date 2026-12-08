// The free MCQ pages read content/mcqs.json, written by `npm run sync-mcqs`.
import fs from "node:fs";
import path from "node:path";

let cache;

export function mcqData() {
  cache ??= JSON.parse(fs.readFileSync(path.join(process.cwd(), "content/mcqs.json"), "utf8"));
  return cache;
}

export const classLabel = (c) =>
  c.classStage === "9th" ? { en: "Class 9", ur: "جماعت نہم" } : { en: "Class 10", ur: "جماعت دہم" };

export function findClass(classSlug) {
  return mcqData().classes.find((c) => c.slug === classSlug);
}

export function findSubject(classSlug, subjectSlug) {
  return findClass(classSlug)?.subjects.find((s) => s.slug === subjectSlug);
}

/** Every chapter page, for generateStaticParams and the sitemap. */
export function allChapterPaths() {
  return mcqData().classes.flatMap((c) =>
    c.subjects.flatMap((s) => s.chapters.map((ch) => ({ cls: c.slug, subject: s.slug, chapter: ch.slug }))),
  );
}
