"use client";

import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { useState } from "react";

import { T } from "./t";

const LETTERS = ["A", "B", "C", "D"];

/**
 * The chapter's questions, attemptable. Question text arrives pre-rendered from the server
 * (KaTeX runs at build time), so this only tracks which option each question got.
 * questions: [{ id, stem, options: [node], correct, answer: node, explanation: node }]
 */
export function McqQuiz({ questions }) {
  const [picked, setPicked] = useState({}); // id -> option index, or -1 for "just show me"

  const attempted = questions.filter((q) => picked[q.id] >= 0);
  const right = attempted.filter((q) => picked[q.id] === q.correct).length;
  const set = (id, value) => setPicked((p) => ({ ...p, [id]: value }));

  return (
    <>
      <ol className="mt-8 space-y-5">
        {questions.map((q, i) => {
          const choice = picked[q.id];
          const done = choice !== undefined;
          return (
            <li key={q.id} className="rounded-3xl border border-border bg-card p-6 shadow-sm">
              <div className="flex gap-3 text-lg font-semibold text-foreground">
                <span className="shrink-0 text-primary">{i + 1}.</span>
                {q.stem}
              </div>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {q.options.map((o, j) => {
                  const isRight = done && j === q.correct;
                  const isWrong = done && j === choice && j !== q.correct;
                  return (
                    <li key={j}>
                      <button
                        type="button"
                        disabled={done}
                        onClick={() => set(q.id, j)}
                        aria-pressed={choice === j}
                        className={[
                          "flex h-full w-full items-start gap-2 rounded-xl border px-3 py-2 text-start transition",
                          isRight
                            ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                            : isWrong
                              ? "border-red-400 bg-red-50 text-red-900"
                              : done
                                ? "border-border opacity-60"
                                : "cursor-pointer border-border hover:border-primary hover:bg-secondary active:scale-[0.99]",
                        ].join(" ")}
                      >
                        <span className="font-bold text-muted-foreground">{LETTERS[j]}</span>
                        <span className="flex-1">{o}</span>
                        {isRight && <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />}
                        {isWrong && <XCircle className="mt-0.5 size-5 shrink-0 text-red-500" />}
                      </button>
                    </li>
                  );
                })}
              </ul>

              {!done ? (
                <button
                  type="button"
                  onClick={() => set(q.id, -1)}
                  className="mt-4 rounded-xl bg-secondary px-4 py-2 text-sm font-bold text-primary hover:bg-emerald-100"
                >
                  <T ur="جواب دیکھیں" en="Show answer" />
                </button>
              ) : (
                <div className="mt-4 rounded-2xl bg-emerald-50 p-4">
                  <p className="flex items-start gap-2 font-bold text-emerald-900">
                    <CheckCircle2 className="mt-1 size-5 shrink-0 text-emerald-600" />
                    <span>
                      {choice === q.correct ? (
                        <T ur="درست! " en="Correct! " />
                      ) : choice >= 0 ? (
                        <T ur="درست جواب: " en="Correct answer: " />
                      ) : null}
                      {LETTERS[q.correct]}. {q.answer}
                    </span>
                  </p>
                  {q.explanation && <div className="mt-2 text-slate-700">{q.explanation}</div>}
                  <button
                    type="button"
                    onClick={() => set(q.id, undefined)}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <RotateCcw className="size-4" />
                    <T ur="دوبارہ کوشش کریں" en="Try again" />
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div
        aria-live="polite"
        className="sticky bottom-4 z-10 mx-auto mt-6 w-fit rounded-full border border-border bg-card/95 px-5 py-2 text-sm font-bold shadow-lg backdrop-blur"
      >
        {attempted.length === 0 ? (
          <T ur="کسی بھی آپشن پر ٹیپ کر کے جواب دیں" en="Tap an option to answer" />
        ) : (
          <T
            ur={`اسکور: ${right} / ${attempted.length}`}
            en={`Score: ${right} / ${attempted.length}${attempted.length === questions.length ? " · all done!" : ""}`}
          />
        )}
      </div>
    </>
  );
}
