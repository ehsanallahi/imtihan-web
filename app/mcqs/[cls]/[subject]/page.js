import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Crumbs, MCQS_CRUMB } from "@/components/mcq-chrome";
import { T } from "@/components/t";
import { classLabel, findClass, findSubject, mcqData } from "@/lib/mcqs";

export const dynamicParams = false;

export function generateStaticParams() {
  return mcqData().classes.flatMap((c) => c.subjects.map((s) => ({ cls: c.slug, subject: s.slug })));
}

export async function generateMetadata({ params }) {
  const { cls, subject } = await params;
  const c = findClass(cls);
  const s = findSubject(cls, subject);
  const name = `${classLabel(c).en} ${s.title.en}`;
  return {
    title: `${name} MCQs, Punjab Board (chapter-wise)`,
    description: `Free chapter-wise ${name} MCQs for Punjab Board, with answers and explanations. ${s.chapters.length} chapters.`,
  };
}

export default async function SubjectPage({ params }) {
  const { cls, subject } = await params;
  const c = findClass(cls);
  const s = findSubject(cls, subject);
  const label = classLabel(c);

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-12">
      <Crumbs items={[MCQS_CRUMB, { ur: `${label.ur}، ${s.title.ur}`, en: `${label.en} ${s.title.en}` }]} />
      <h1 className="mt-4 text-3xl font-extrabold text-emerald-900">
        <T ur={`${label.ur} ${s.title.ur} کے MCQs`} en={`${label.en} ${s.title.en} MCQs`} />
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">
        <T ur="پنجاب بورڈ۔ اپنا باب چنیں۔" en="Punjab Board. Pick a chapter." />
      </p>

      <ol className="mt-8 space-y-3">
        {s.chapters.map((ch, i) => (
          <li key={ch.slug} data-reveal style={{ "--delay": `${Math.min(i, 6) * 50}ms` }}>
            <Link
              href={`/mcqs/${c.slug}/${s.slug}/${ch.slug}`}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4 shadow-sm transition hover:border-primary hover:shadow-md"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary font-bold text-primary">
                {ch.number}
              </span>
              <span className="flex-1">
                <span className="block font-bold text-foreground">
                  <T ur={ch.title.ur} en={ch.title.en} />
                </span>
                <span className="block text-sm text-muted-foreground">
                  <T ur={`${ch.questions.length} مفت سوال`} en={`${ch.questions.length} free questions`} />
                </span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-muted-foreground transition group-hover:text-primary rtl:rotate-180" />
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
