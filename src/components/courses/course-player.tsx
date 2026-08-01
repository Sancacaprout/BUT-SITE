"use client";

import { Bookmark, CheckCircle2, Circle, Compass, ListChecks, RotateCcw, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Course, CourseExercise } from "@/content/courses/types";
import { domainLabels, getRelatedCourses, levelLabels } from "@/content/courses";
import type { Exercise, QuizQuestion } from "@/content/week-1";
import { PracticeLab } from "@/components/learning/practice-lab";
import { QuizCard } from "@/components/quiz/quiz-card";
import { ProgressBar } from "@/components/progress/progress-bar";
import { useProgress } from "@/lib/progress/progress-store";

export function CoursePlayer({ course }: { course: Course }) {
  const { state, markLesson, setExerciseStatus } = useProgress();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showCorrection, setShowCorrection] = useState<Record<string, boolean>>({});
  const related = useMemo(() => getRelatedCourses(course), [course]);

  const completedSections = course.sections.filter((section) => state.lessons[section.id]).length;
  const completedExercises = course.exercises.filter((exercise) => state.exercises[exercise.id] === "done").length;
  const complete = Boolean(state.lessons[`course:${course.id}:complete`]);
  const progress = complete
    ? 100
    : Math.round(((completedSections + completedExercises) / Math.max(1, course.sections.length + course.exercises.length)) * 100);
  const activeSection = course.sections[activeIndex];

  useEffect(() => {
    markLesson(`course:${course.id}:started`, true);
  }, [course.id, markLesson]);

  function finishCourse() {
    course.sections.forEach((section) => markLesson(section.id, true));
    course.exercises.forEach((exercise) => setExerciseStatus(exercise.id, "done"));
    markLesson(`course:${course.id}:complete`, true);
  }

  return (
    <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-6">
      <div className="min-w-0">
        <section className="rounded-lg border border-line bg-surface p-6 shadow-sm">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-md bg-accent-soft px-2 py-1 text-xs font-semibold text-accent-strong">
              {domainLabels[course.domain]}
            </span>
            <span className="rounded-md bg-surface-muted px-2 py-1 text-xs text-muted-foreground">
              {levelLabels[course.level]}
            </span>
            <span className="rounded-md bg-surface-muted px-2 py-1 text-xs text-muted-foreground">
              {course.estimatedMinutes} min
            </span>
          </div>
          <h1 className="mt-4 text-4xl font-semibold text-foreground">{course.title}</h1>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-muted-foreground">{course.subtitle}</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <InfoBox title="Objectifs" items={course.objectives} />
            <InfoBox title="Prérequis" items={course.prerequisites.length ? course.prerequisites : ["Aucun prérequis bloquant. Commence doucement."]} />
          </div>
        </section>

        <section className="mt-6 rounded-lg border border-line bg-surface p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-sm text-accent-strong">Étapes du cours</p>
              <h2 className="mt-1 text-2xl font-semibold text-foreground">{activeSection.title}</h2>
            </div>
            <span className="rounded-md bg-surface-muted px-3 py-2 text-sm text-muted-foreground">
              {activeIndex + 1}/{course.sections.length}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {course.sections.map((section, index) => {
              const done = Boolean(state.lessons[section.id]);
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`interactive-button inline-flex h-9 items-center gap-2 rounded-md border px-3 text-sm font-semibold ${
                    activeIndex === index
                      ? "border-accent bg-accent text-accent-contrast"
                      : done
                        ? "status-done"
                        : "border-line bg-surface-muted text-muted-foreground"
                  }`}
                >
                  {done ? <CheckCircle2 size={15} aria-hidden="true" /> : <Circle size={15} aria-hidden="true" />}
                  {index + 1}
                </button>
              );
            })}
          </div>

          <article className="feedback-card mt-5 rounded-lg border border-line bg-background p-5">
            <p className="text-base leading-8 text-muted-foreground">{activeSection.content}</p>
            {activeSection.code ? (
              <pre className="mt-4 overflow-auto rounded-md bg-code p-4 text-sm leading-6 text-code-foreground">
                {activeSection.code}
              </pre>
            ) : null}
            {activeSection.keyTakeaways?.length ? <InfoBox title="À retenir" items={activeSection.keyTakeaways} compact /> : null}
          </article>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => markLesson(activeSection.id, true)}
              className="interactive-button inline-flex h-10 items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-accent-contrast hover:bg-accent-hover"
            >
              <CheckCircle2 size={17} aria-hidden="true" />
              J&apos;ai compris cette étape
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((current) => Math.min(course.sections.length - 1, current + 1))}
              className="interactive-button inline-flex h-10 items-center justify-center rounded-md border border-line bg-surface px-4 text-sm font-semibold hover:bg-surface-muted"
            >
              Continuer
            </button>
          </div>
        </section>

        <section className="mt-6 space-y-4">
          <div>
            <p className="font-mono text-sm text-accent-strong">Pratique</p>
            <h2 className="mt-1 text-2xl font-semibold text-foreground">Exercices intégrés</h2>
          </div>
          {course.exercises.map((exercise) => (
            <article key={exercise.id} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{exercise.title}</h3>
                  <p className="mt-2 leading-7 text-muted-foreground">{exercise.statement}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setExerciseStatus(exercise.id, "review")}
                  className="interactive-button inline-flex h-9 items-center justify-center gap-2 rounded-md border border-warning/35 bg-warning-soft px-3 text-sm font-semibold text-warning-strong"
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  À revoir
                </button>
              </div>

              <details className="mt-4 rounded-md border border-line bg-surface-muted/70 px-3 py-2 text-sm">
                <summary className="cursor-pointer font-semibold text-foreground">Indices progressifs</summary>
                <ul className="mt-3 space-y-2 text-muted-foreground">
                  {exercise.hints.map((hint) => (
                    <li key={hint}>• {hint}</li>
                  ))}
                </ul>
              </details>

              {exercise.labMode && exercise.labMode !== "none" ? (
                <div className="mt-4">
                  <PracticeLab exercise={toLegacyExercise(exercise)} />
                </div>
              ) : null}

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setExerciseStatus(exercise.id, "done")}
                  className="interactive-button inline-flex h-9 items-center justify-center gap-2 rounded-md bg-success px-3 text-sm font-semibold text-white"
                >
                  <CheckCircle2 size={16} aria-hidden="true" />
                  J&apos;ai essayé et réussi
                </button>
                <button
                  type="button"
                  onClick={() => setShowCorrection((current) => ({ ...current, [exercise.id]: !current[exercise.id] }))}
                  className="interactive-button inline-flex h-9 items-center justify-center rounded-md border border-line bg-surface px-3 text-sm font-semibold hover:bg-surface-muted"
                >
                  {showCorrection[exercise.id] ? "Cacher la correction" : "Voir la correction"}
                </button>
              </div>

              {showCorrection[exercise.id] ? (
                <div className="feedback-card mt-4 rounded-md border border-success/35 bg-success-soft p-4 text-sm leading-6 text-success-strong">
                  {exercise.hints[exercise.hints.length - 1] ?? "Compare ton raisonnement avec les objectifs du cours."}
                </div>
              ) : null}
            </article>
          ))}
        </section>

        <div className="mt-6">
          <QuizCard quizId={`course:${course.id}`} questions={course.quiz as QuizQuestion[]} />
        </div>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-lg border border-line bg-surface p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-foreground">Progression</h2>
            <span className="font-mono text-sm text-muted-foreground">{progress}%</span>
          </div>
          <div className="mt-4">
            <ProgressBar value={progress} />
          </div>
          <button
            type="button"
            onClick={finishCourse}
            className="interactive-button mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-accent-contrast hover:bg-accent-hover"
          >
            <Sparkles size={17} aria-hidden="true" />
            Cours terminé
          </button>
        </div>

        <div className="rounded-lg border border-line bg-surface p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <ListChecks size={18} aria-hidden="true" />
            Sommaire
          </h2>
          <div className="mt-3 space-y-1">
            {course.sections.map((section, index) => (
              <button
                type="button"
                key={section.id}
                onClick={() => setActiveIndex(index)}
                className="interactive-button flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-surface-muted"
              >
                <span>{section.title}</span>
                {state.lessons[section.id] ? <CheckCircle2 size={15} className="text-success" aria-hidden="true" /> : null}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-line bg-surface p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <Compass size={18} aria-hidden="true" />
            Cours liés
          </h2>
          <div className="mt-3 space-y-2">
            {related.map((item) => (
              <Link key={item.id} href={`/learn/${item.slug}`} className="block rounded-md bg-surface-muted px-3 py-2 text-sm text-foreground hover:bg-accent-soft">
                {item.title}
              </Link>
            ))}
          </div>
        </div>

        <Link
          href="/learn"
          className="interactive-button flex h-10 items-center justify-center gap-2 rounded-md border border-line bg-surface text-sm font-semibold hover:bg-surface-muted"
        >
          <Bookmark size={16} aria-hidden="true" />
          Retour aux cours
        </Link>
      </aside>
    </div>
  );
}

function InfoBox({ title, items, compact = false }: { title: string; items: string[]; compact?: boolean }) {
  return (
    <div className={compact ? "mt-4" : "rounded-md border border-line bg-background p-4"}>
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <ul className="mt-2 space-y-1.5 text-sm leading-6 text-muted-foreground">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

function toLegacyExercise(exercise: CourseExercise): Exercise {
  return {
    id: exercise.id,
    title: exercise.title,
    day: 0,
    difficulty: exercise.difficulty,
    estimatedMinutes: exercise.estimatedMinutes,
    skills: exercise.skills,
    statement: exercise.statement,
    frequentMistakes: exercise.frequentMistakes,
    hints: exercise.hints,
    correctionId: exercise.correctionId,
  };
}
