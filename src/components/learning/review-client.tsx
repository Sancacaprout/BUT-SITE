"use client";

import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { courses } from "@/content/courses";
import type { RevisionCard } from "@/content/week-1";
import { useProgress } from "@/lib/progress/progress-store";

export function ReviewClient({ cards }: { cards: RevisionCard[] }) {
  const { state, setExerciseStatus } = useProgress();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const card = cards[index % cards.length];
  const courseExercises = courses.flatMap((course) => course.exercises.map((exercise) => ({ ...exercise, course })));
  const weakExercises = courseExercises.filter(({ id }) => ["review", "stuck"].includes(state.exercises[id] ?? ""));
  const weakSkills = useMemo(() => {
    const grouped = new Map<string, number>();
    weakExercises.forEach((exercise) => exercise.skills.forEach((skill) => grouped.set(skill, (grouped.get(skill) ?? 0) + 1)));
    return Array.from(grouped.entries()).sort((a, b) => b[1] - a[1]).slice(0, 8);
  }, [weakExercises]);

  function next() {
    setIndex((current) => (current + 1) % cards.length);
    setRevealed(false);
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-6">
      <section>
        <p className="font-mono text-sm text-accent-strong">Réviser mes points faibles</p>
        <h1 className="mt-2 text-4xl font-semibold text-foreground">Ce qui mérite un deuxième passage</h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-muted-foreground">
          Retrouve les exercices marqués À revoir ou Non compris, puis utilise les cartes rapides pour consolider les notions.
        </p>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-5">
          <article className="rounded-lg border border-line bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-semibold text-foreground">Exercices à reprendre</h2>
            {weakExercises.length ? (
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {weakExercises.map((exercise) => (
                  <div key={exercise.id} className="rounded-md border border-line bg-background p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-foreground">{exercise.title}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{exercise.course.title}</p>
                      </div>
                      {state.exercises[exercise.id] === "stuck" ? <XCircle size={17} className="text-danger" aria-hidden="true" /> : <RotateCcw size={17} className="text-warning" aria-hidden="true" />}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Link href={`/learn/${exercise.course.slug}`} className="interactive-button inline-flex h-8 items-center rounded-md bg-accent px-3 text-xs font-semibold text-accent-contrast">
                        Reprendre le cours
                      </Link>
                      <button type="button" onClick={() => setExerciseStatus(exercise.id, "done")} className="interactive-button inline-flex h-8 items-center gap-1 rounded-md border border-success/35 bg-success-soft px-3 text-xs font-semibold text-success-strong">
                        <CheckCircle2 size={14} aria-hidden="true" />
                        Réussi
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 rounded-md border border-line bg-background p-4 text-sm leading-6 text-muted-foreground">
                Rien à revoir pour l&apos;instant. Marque un exercice À revoir ou Non compris depuis un cours pour le retrouver ici.
              </p>
            )}
          </article>

          <article className="rounded-lg border border-line bg-surface p-6 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-accent-soft px-2 py-1 font-mono text-xs text-accent-strong">{card.skill}</span>
              <span className="rounded-md bg-surface-muted px-2 py-1 text-xs font-medium text-muted-foreground">{index + 1}/{cards.length}</span>
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-foreground">{card.title}</h2>
            <p className="mt-5 rounded-md bg-surface-muted p-5 text-lg leading-8 text-foreground">{revealed ? card.back : card.front}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" onClick={() => setRevealed((current) => !current)} className="interactive-button inline-flex h-10 items-center justify-center rounded-md bg-ink px-4 text-sm font-medium text-ink-contrast hover:bg-ink-strong">
                {revealed ? "Cacher" : "Révéler"}
              </button>
              <button type="button" onClick={next} className="interactive-button inline-flex h-10 items-center justify-center gap-2 rounded-md border border-success/35 bg-success-soft px-4 text-sm font-medium text-success-strong hover:border-success">
                <CheckCircle2 size={17} aria-hidden="true" />
                Je sais
              </button>
              <button type="button" onClick={() => { setExerciseStatus(`review-${card.id}`, "review"); next(); }} className="interactive-button inline-flex h-10 items-center justify-center gap-2 rounded-md border border-warning/35 bg-warning-soft px-4 text-sm font-medium text-warning-strong hover:border-warning">
                <RotateCcw size={17} aria-hidden="true" />
                Je ne sais pas
              </button>
            </div>
          </article>
        </div>

        <aside className="rounded-lg border border-line bg-surface p-5 shadow-sm lg:sticky lg:top-24 lg:self-start">
          <h2 className="text-xl font-semibold text-foreground">Notions faibles détectées</h2>
          {weakSkills.length ? (
            <div className="mt-4 space-y-2">
              {weakSkills.map(([skill, count]) => (
                <div key={skill} className="flex items-center justify-between rounded-md bg-surface-muted px-3 py-2 text-sm">
                  <span className="text-foreground">{skill}</span>
                  <span className="font-mono text-muted-foreground">{count}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Les notions faibles apparaîtront quand tu marqueras des exercices à revoir.</p>
          )}
        </aside>
      </section>
    </div>
  );
}