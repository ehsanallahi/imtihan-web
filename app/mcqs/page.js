import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { T } from "@/components/t";
import { classLabel, mcqData } from "@/lib/mcqs";

export const metadata = {
  title: "Free MCQs for Class 9 and 10, Punjab Board",
  description:
    "Free chapter-wise MCQs with answers and explanations for Punjab Board Matric: Class 9 and Class 10 Mathematics, Physics, Chemistry, Biology, English, Urdu and more.",
};

export default function McqIndex() {
  const { classes } = mcqData();
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-14">
      <h1 className="text-center text-3xl font-extrabold text-emerald-900 md:text-4xl">
        <T ur="مفت MCQs، باب وار" en="Free MCQs, chapter by chapter" />
      </h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-muted-foreground">
        <T
          ur="پنجاب بورڈ کی جماعت نہم اور دہم کے لیے، جوابات اور وضاحت کے ساتھ۔ ہر باب کے 10 سوال یہاں مفت ہیں، باقی ایپ میں۔"
          en="For Punjab Board Class 9 and 10, with answers and explanations. 10 questions from every chapter are free here; the rest are in the app."
        />
      </p>

      {classes.map((c) => {
        const label = classLabel(c);
        return (
          <section key={c.slug} className="mt-12">
            <h2 data-reveal className="text-2xl font-extrabold text-emerald-900">
              <T ur={label.ur} en={label.en} />
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {c.subjects.map((s, i) => (
                <Link
                  key={s.slug}
                  href={`/mcqs/${c.slug}/${s.slug}`}
                  data-reveal
                  style={{ "--delay": `${(i % 3) * 70}ms` }}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
                >
                  <span>
                    <span className="block font-bold text-foreground">
                      <T ur={s.title.ur} en={s.title.en} />
                    </span>
                    <span className="block text-sm text-muted-foreground">
                      <T ur={`${s.chapters.length} ابواب`} en={`${s.chapters.length} chapters`} />
                    </span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-muted-foreground transition group-hover:text-primary rtl:rotate-180" />
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
