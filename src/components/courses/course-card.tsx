"use client";

import { ArrowRight, Bookmark, CheckCircle2, Clock, PlayCircle, RotateCcw } from "lucide-react";
import Link from "next/link";
import type { Course } from "@/content/courses/types";
import { domainLabels, levelLabels } from "@/content/courses";
import { useProgress } from "@/lib/progress/progress-store";

export function CourseCard({ course }: { course: Course }) {
  const { state } = useProgress();
  const sectionDone = course.sections.filter((section) => state.lessons[section.id]).length;
  const exerciseDone = course.exercises.filter((exercise) => state.exercises[exercise.id] === "done").length;
  const inReview = course.exercises.some((exercise) => ["review", "stuck"].includes(state.exercises[exercise.id] ?? ""));
  const complete = Boolean(state.lessons[`course:${course.id}:complete`]);
  const started = complete || sectionDone > 0 || exerciseDone > 0 || Boolean(state.quizScores[`course:${course.id}`]);
  const progress = complete
    ? 100
    : Math.round(((sectionDone + exerciseDone) / Math.max(1, course.sections.length + course.exercises.length)) * 100);

  const status = complete ? "Terminé" : inReview ? "À revoir" : started ? "En cours" : "Non commencé";
  const StatusIcon = complete ? CheckCircle2 : inReview ? RotateCcw : started ? PlayCircle : Bookmark;

  return (
    <Link
      href={`/learn/${course.slug}`}
      className="content-card group flex h-full flex-col rounded-lg border border-line bg-surface p-4 shadow-sm hover:border-accent"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-md bg-accent-soft px-2 py-1 text-xs font-semibold text-accent-strong">
          {domainLabels[course.domain]}
        </span>
        <span className="inline-flex items-center gap-1 rounded-md bg-surface-muted px-2 py-1 text-xs text-muted-foreground">
          <StatusIcon size={13} aria-hidden="true" />
          {status}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-6 text-foreground">{course.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{course.subtitle}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1 rounded-md bg-surface-muted px-2 py-1 text-xs text-muted-foreground">
          <Clock size={13} aria-hidden="true" />
          {course.estimatedMinutes} min
        </span>
        <span className="rounded-md bg-surface-muted px-2 py-1 text-xs text-muted-foreground">
          {levelLabels[course.level]}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {course.skills.slice(0, 4).map((skill) => (
          <span key={skill} className="rounded-md border border-line px-2 py-1 text-xs text-muted-foreground">
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-5">
        <div className="h-1.5 overflow-hidden rounded-full bg-surface-muted">
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent-strong group-hover:text-accent">
          Lancer
          <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}
