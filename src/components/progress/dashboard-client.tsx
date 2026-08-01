"use client";

import { AlertTriangle, BookOpen, CheckCircle2, Clock, Compass, RotateCcw } from "lucide-react";
import Link from "next/link";
import { courses, domainLabels, getRecommendedCourses } from "@/content/courses";
import type { Course, CourseDomain } from "@/content/courses/types";
import { saeCases } from "@/content/sae-cases";
import { weeks } from "@/content/weeks";
import { ProgressBar } from "@/components/progress/progress-bar";
import { useProgress } from "@/lib/progress/progress-store";

export function DashboardClient() {
  const { state } = useProgress();
  const legacyExercises = weeks.flatMap((week) => week.days.flatMap((day) => day.afternoonExercises));
  const courseExercises = courses.flatMap((course) => course.exercises);
  const allExercises = [...legacyExercises, ...courseExercises];
  const doneExercises = allExercises.filter((exercise) => state.exercises[exercise.id] === "done").length;
  const reviewExercises = allExercises.filter((exercise) => ["review", "stuck"].includes(state.exercises[exercise.id] ?? ""));
  const startedCourses = courses.filter((course) => getCourseProgress(course, state) > 0 && getCourseProgress(course, state) < 100);
  const completedCourses = courses.filter((course) => getCourseProgress(course, state) >= 100);
  const nextCourse = startedCourses[0] ?? getRecommendedCourses().find((course) => getCourseProgress(course, state) < 100) ?? courses[0];
  const globalCourseProgress = Math.round(
    courses.reduce((total, course) => total + getCourseProgress(course, state), 0) / Math.max(1, courses.length),
  );

  const domainProgress = Object.entries(domainLabels).map(([domain, label]) => {
    const items = courses.filter((course) => course.domain === domain);
    const value = Math.round(items.reduce((total, course) => total + getCourseProgress(course, state), 0) / Math.max(1, items.length));
    return { domain: domain as CourseDomain, label, value, total: items.length };
  }).filter((item) => item.total > 0);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-6">
      <section>
        <p className="font-mono text-sm text-accent-strong">Tableau de bord</p>
        <h1 className="mt-2 text-4xl font-semibold text-foreground">Ton apprentissage à la demande</h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-muted-foreground">
          Suis les cours commencés, les notions fortes/faibles, les exercices à revoir et ta préparation aux SAE.
        </p>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Metric title="Progression cours" value={`${globalCourseProgress}%`} icon={BookOpen} />
        <Metric title="Cours terminés" value={`${completedCourses.length}/${courses.length}`} icon={CheckCircle2} />
        <Metric title="Exercices réussis" value={`${doneExercises}/${allExercises.length}`} icon={CheckCircle2} />
        <Metric title="À revoir" value={String(reviewExercises.length)} icon={RotateCcw} />
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-5">
          <div className="rounded-lg border border-line bg-surface p-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Prochain cours recommandé</h2>
                <p className="mt-1 text-sm text-muted-foreground">Reprendre une notion courte, pas un calendrier complet.</p>
              </div>
              <Link href={`/learn/${nextCourse.slug}`} className="interactive-button inline-flex h-10 items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-accent-contrast hover:bg-accent-hover">
                Continuer
              </Link>
            </div>
            <div className="mt-4 rounded-md border border-line bg-background p-4">
              <p className="text-lg font-semibold text-foreground">{nextCourse.title}</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{nextCourse.subtitle}</p>
              <div className="mt-4"><ProgressBar value={getCourseProgress(nextCourse, state)} /></div>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-semibold text-foreground">Progression par domaine</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {domainProgress.map((item) => (
                <div key={item.domain} className="rounded-md border border-line bg-background p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-foreground">{item.label}</p>
                    <span className="font-mono text-xs text-muted-foreground">{item.value}%</span>
                  </div>
                  <div className="mt-3"><ProgressBar value={item.value} /></div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-line bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-semibold text-foreground">Cours commencés</h2>
            {startedCourses.length ? (
              <div className="mt-4 space-y-3">
                {startedCourses.slice(0, 6).map((course) => (
                  <Link key={course.id} href={`/learn/${course.slug}`} className="interactive-button block rounded-md border border-line bg-background p-3 hover:bg-surface-muted">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-foreground">{course.title}</span>
                      <span className="font-mono text-xs text-muted-foreground">{getCourseProgress(course, state)}%</span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm leading-6 text-muted-foreground">Aucun cours commencé. Lance un cours depuis /learn.</p>
            )}
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-lg border border-line bg-surface p-5 shadow-sm">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground"><Clock size={19} aria-hidden="true" /> Dernière activité</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {state.lastActivity
                ? new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(state.lastActivity))
                : "Aucune activité enregistrée pour le moment."}
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-semibold text-foreground">Points faibles à revoir</h2>
            {reviewExercises.length ? (
              <div className="mt-3 space-y-2">
                {reviewExercises.slice(0, 8).map((exercise) => (
                  <Link key={exercise.id} href="/review" className="block rounded-md bg-surface-muted px-3 py-2 text-sm text-foreground hover:bg-accent-soft">
                    {exercise.title}
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm leading-6 text-muted-foreground">Aucun point faible marqué. Quand tu bloques, utilise À revoir ou Non compris.</p>
            )}
          </div>

          <div className="rounded-lg border border-line bg-surface p-5 shadow-sm">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground"><Compass size={19} aria-hidden="true" /> Préparation SAE</h2>
            <div className="mt-3 space-y-2">
              {saeCases.slice(0, 3).map((saeCase) => (
                <Link key={saeCase.id} href={`/sae/${saeCase.slug}`} className="block rounded-md bg-surface-muted px-3 py-2 text-sm text-foreground hover:bg-accent-soft">
                  {saeCase.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-line bg-warning-soft p-5 shadow-sm">
            <div className="flex gap-3">
              <AlertTriangle className="mt-0.5 shrink-0 text-warning-strong" size={20} aria-hidden="true" />
              <p className="text-sm leading-6 text-foreground">Les semaines existent encore dans /week, mais les cours à la demande sont maintenant le parcours principal.</p>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

function getCourseProgress(course: Course, state: { lessons: Record<string, boolean>; exercises: Record<string, string>; quizScores: Record<string, number> }) {
  if (state.lessons[`course:${course.id}:complete`]) return 100;
  const sectionDone = course.sections.filter((section) => state.lessons[section.id]).length;
  const exerciseDone = course.exercises.filter((exercise) => state.exercises[exercise.id] === "done").length;
  const quizScore = state.quizScores[`course:${course.id}`] ?? 0;
  return Math.min(99, Math.round(((sectionDone + exerciseDone + quizScore) / Math.max(1, course.sections.length + course.exercises.length + course.quiz.length)) * 100));
}

function Metric({ title, value, icon: Icon }: { title: string; value: string; icon: typeof CheckCircle2 }) {
  return (
    <div className="content-card rounded-lg border border-line bg-surface p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <Icon size={20} className="text-accent" aria-hidden="true" />
      </div>
      <p className="mt-4 font-mono text-3xl font-semibold text-foreground">{value}</p>
    </div>
  );
}