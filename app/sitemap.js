import { allChapterPaths, mcqData } from "@/lib/mcqs";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  const pages = ["", "/testers", "/results", "/mcqs", "/privacy", "/terms", "/delete-account", "/contact"];
  const subjects = mcqData().classes.flatMap((c) => c.subjects.map((s) => `/mcqs/${c.slug}/${s.slug}`));
  const chapters = allChapterPaths().map((p) => `/mcqs/${p.cls}/${p.subject}/${p.chapter}`);
  return [...pages, ...subjects, ...chapters].map((path) => ({ url: `${SITE_URL}${path}` }));
}
