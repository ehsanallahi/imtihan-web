import "katex/dist/katex.min.css";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import { Crumbs, MCQS_CRUMB } from "@/components/mcq-chrome";
import { McqQuiz } from "@/components/mcq-quiz";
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
          ur={`پنجاب بورڈ کے ${ch.questions.length} MCQs، جواب اور وضاحت کے ساتھ۔ کسی آپشن پر ٹیپ کریں، فوراً پتا چلے گا کہ جواب درست ہے یا نہیں، اور کیوں۔`}
          en={`${ch.questions.length} Punjab Board MCQs with answers and explanations. Tap an option to answer; you will see if it is right and why.`}
        />
      </p>

      <McqQuiz
        questions={ch.questions.map((q) => ({
          id: q.id,
          correct: q.correct,
          stem: <BiRich value={q.stem} />,
          options: q.options.map((o, j) => <BiRich key={j} value={o} />),
          answer: <BiRich value={q.options[q.correct]} />,
          explanation: q.explanation ? <BiRich value={q.explanation} /> : null,
        }))}
      />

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
