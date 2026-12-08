import "katex/dist/katex.min.css";

import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { Crumbs, MCQS_CRUMB } from "@/components/mcq-chrome";
import { BiRich } from "@/components/rich-text";
import { StoreButton } from "@/components/store-button";
import { T } from "@/components/t";
import { allChapterPaths, classLabel, findClass, findSubject } from "@/lib/mcqs";

export const dynamicParams = false;

export function generateStaticParams() {
  return allChapterPaths();
}

function lookup({ cls, subject, chapter }) {
  const c = findClass(cls);
  const s = findSubject(cls, subject);
  const index = s.chapters.findIndex((ch) => ch.slug === chapter);
  return { c, s, ch: s.chapters[index], prev: s.chapters[index - 1], next: s.chapters[index + 1] };
}

export async function generateMetadata({ params }) {
  const { c, s, ch } = lookup(await params);
  const name = `${classLabel(c).en} ${s.title.en} Chapter ${ch.number}`;
  return {
    title: `${name} MCQs: ${ch.title.en} (Punjab Board)`,
    description: `${ch.questions.length} free MCQs with answers and explanations for ${name}, ${ch.title.en}, Punjab Board Matric.`,
  };
}

const LETTERS = ["A", "B", "C", "D"];

export default async function ChapterPage({ params }) {
  const { c, s, ch, prev, next } = lookup(await params);
  const label = classLabel(c);
  const base = `/mcqs/${c.slug}/${s.slug}`;

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <Crumbs
        items={[
          MCQS_CRUMB,
          { href: base, ur: `${label.ur}، ${s.title.ur}`, en: `${label.en} ${s.title.en}` },
          { ur: `باب ${ch.number}`, en: `Chapter ${ch.number}` },
        ]}
      />
      <h1 className="mt-4 text-2xl font-extrabold text-emerald-900 md:text-3xl">
        <T
          ur={`${label.ur} ${s.title.ur}، باب ${ch.number}: ${ch.title.ur}`}
          en={`${label.en} ${s.title.en} Chapter ${ch.number}: ${ch.title.en}`}
        />
      </h1>
      <p className="mt-2 text-muted-foreground">
        <T
          ur={`پنجاب بورڈ کے ${ch.questions.length} MCQs، جواب اور وضاحت کے ساتھ۔ پہلے خود حل کریں، پھر “جواب دیکھیں” دبائیں۔`}
          en={`${ch.questions.length} Punjab Board MCQs with answers and explanations. Try each one first, then tap “Show answer”.`}
        />
      </p>

      <ol className="mt-8 space-y-5">
        {ch.questions.map((q, i) => (
          <li key={q.id} className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <div className="flex gap-3 text-lg font-semibold text-foreground">
              <span className="shrink-0 text-primary">{i + 1}.</span>
              <BiRich value={q.stem} />
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {q.options.map((o, j) => (
                <li key={j} className="flex items-start gap-2 rounded-xl border border-border px-3 py-2">
                  <span className="font-bold text-muted-foreground">{LETTERS[j]}</span>
                  <BiRich value={o} />
                </li>
              ))}
            </ul>
            <details className="group mt-4">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-xl bg-secondary px-4 py-2 text-sm font-bold text-primary hover:bg-emerald-100 [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden"><T ur="جواب دیکھیں" en="Show answer" /></span>
                <span className="hidden group-open:inline"><T ur="جواب چھپائیں" en="Hide answer" /></span>
              </summary>
              <div className="mt-3 rounded-2xl bg-emerald-50 p-4">
                <p className="flex items-start gap-2 font-bold text-emerald-900">
                  <CheckCircle2 className="mt-1 size-5 shrink-0 text-emerald-600" />
                  <span>
                    {LETTERS[q.correct]}. <BiRich value={q.options[q.correct]} />
                  </span>
                </p>
                <div className="mt-2 text-slate-700">
                  <BiRich value={q.explanation} />
                </div>
              </div>
            </details>
          </li>
        ))}
      </ol>

      <section className="mt-10 rounded-3xl bg-emerald-900 px-6 py-8 text-center text-white">
        <h2 className="text-xl font-extrabold">
          <T
            ur={`اس باب کے تمام ${ch.total} سوال ایپ میں حل کریں`}
            en={`Practise all ${ch.total} questions from this chapter in the app`}
          />
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-emerald-100">
          <T
            ur="ایپ آپ کے جوابات سے کمزور موضوعات ڈھونڈتی ہے اور روزانہ کا مطالعہ پلان بناتی ہے۔"
            en="The app finds your weak topics from your answers and builds a daily study plan."
          />
        </p>
        <div className="mt-5">
          <StoreButton onDark />
        </div>
      </section>

      <nav className="mt-8 flex flex-wrap justify-between gap-3 text-sm font-semibold">
        {prev ? (
          <Link href={`${base}/${prev.slug}`} className="inline-flex items-center gap-1.5 text-primary hover:underline">
            <ArrowLeft className="size-4 rtl:rotate-180" />
            <T ur={`باب ${prev.number}`} en={`Chapter ${prev.number}`} />
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`${base}/${next.slug}`} className="inline-flex items-center gap-1.5 text-primary hover:underline">
            <T ur={`باب ${next.number}`} en={`Chapter ${next.number}`} />
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        )}
      </nav>
    </main>
  );
}
