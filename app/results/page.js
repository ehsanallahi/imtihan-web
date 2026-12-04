import { ArrowRight, Info } from "lucide-react";

import { StoreButton } from "@/components/store-button";
import { T } from "@/components/t";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RESULT_BOARDS } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Check your Matric result",
  description:
    "Links to the official result websites of every Matric board in Pakistan: Punjab, Federal, Sindh, KPK, Balochistan and AJK.",
};

// We only link to the boards' own sites, in the same tab so Back returns here. Results are behind each board's captcha
// and contain students' personal details, so this site never fetches or stores them.
export default function Results() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-14">
      <h1 className="text-center text-3xl font-extrabold text-emerald-900 md:text-4xl">
        <T ur="اپنا میٹرک کا نتیجہ دیکھیں" en="Check your Matric result" />
      </h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-muted-foreground">
        <T
          ur="اپنا بورڈ چنیں۔ اسی ٹیب میں بورڈ کی سرکاری ویب سائٹ کھلے گی، جہاں آپ اپنا رول نمبر درج کر کے نتیجہ دیکھ سکتے ہیں۔ نتیجہ دیکھنے کے بعد واپس آنے کے لیے Back دبائیں۔"
          en="Pick your board. Its official website opens in this tab, where you enter your roll number to see your result. Tap Back to come back here afterwards."
        />
      </p>

      <Card data-reveal className="mx-auto mt-8 max-w-2xl gap-2 rounded-3xl bg-secondary px-6 py-5 text-base ring-0">
        <p className="font-bold text-emerald-900">
          <T ur="آپ کو یہ چاہیے ہوگا:" en="You will need:" />
        </p>
        <ul className="list-disc space-y-1 ps-6 text-secondary-foreground">
          <li><T ur="آپ کا رول نمبر (رول نمبر سلپ پر لکھا ہوتا ہے)" en="Your roll number (it is on your roll number slip)" /></li>
          <li><T ur="امتحان کی قسم (سالانہ یا ضمنی) اور سال" en="The exam type (annual or supplementary) and year" /></li>
        </ul>
      </Card>

      <div className="mt-12 space-y-10">
        {RESULT_BOARDS.map((group) => (
          <section key={group.province.en}>
            <h2 data-reveal className="text-xl font-extrabold text-emerald-900">
              <T ur={group.province.ur} en={group.province.en} />
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.boards.map((board, i) => (
                <a
                  key={board.url}
                  href={board.url}
                  data-reveal
                  style={{ "--delay": `${(i % 3) * 70}ms` }}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
                >
                  <span>
                    <span className="block font-bold text-foreground">
                      <T ur={`${board.ur} بورڈ`} en={board.en} />
                    </span>
                    <span dir="ltr" className="block text-sm text-muted-foreground">
                      {new URL(board.url).hostname.replace(/^www\./, "")}
                    </span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-muted-foreground transition group-hover:text-primary rtl:rotate-180" />
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-10 flex items-start gap-2 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0" />
        <T
          ur="امتحان کسی بھی بورڈ سے منسلک نہیں۔ یہ لنک بورڈز کی اپنی ویب سائٹس کے ہیں؛ ہم کسی کا نتیجہ نہ دیکھتے ہیں نہ محفوظ کرتے ہیں۔ نتیجے کے دن بورڈ کی ویب سائٹ سست ہو سکتی ہے، تھوڑی دیر بعد دوبارہ کوشش کریں۔"
          en="Imtihan is not affiliated with any board. These links go to the boards' own websites; we never see or store anyone's result. Board sites can be slow on result day, so if one does not load, try again a little later."
        />
      </p>

      <section data-reveal className="mt-12 rounded-3xl bg-emerald-900 px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-extrabold">
          <T ur="نہم کا نتیجہ آ گیا؟ اب دہم کی تیاری شروع کریں" en="Got your Class 9 result? Start preparing for Class 10" />
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-emerald-100">
          <T
            ur="امتحان ایپ آپ کے کمزور موضوعات ڈھونڈ کر روزانہ کا مطالعہ پلان بناتی ہے، اردو اور انگریزی میں۔"
            en="Imtihan finds your weak topics and builds a daily study plan, in Urdu and English."
          />
        </p>
        <div className="mt-6">
          <StoreButton onDark />
        </div>
      </section>
    </main>
  );
}
