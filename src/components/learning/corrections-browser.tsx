"use client";

import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { courses, domainLabels } from "@/content/courses";
import type { CourseDomain } from "@/content/courses/types";
import type { Correction } from "@/content/week-1";
import { CorrectionPanel } from "@/components/learning/correction-panel";

type CorrectionItem = Correction & {
  courseId?: string;
  courseTitle?: string;
  domain?: CourseDomain;
  difficulty?: string;
  sourceKind?: "week" | "course";
};

const courseCorrections: CorrectionItem[] = courses.flatMap((course) =>
  course.exercises.map((exercise) => ({
    id: exercise.correctionId,
    week: 0,
    day: 0,
    exerciseId: exercise.id,
    title: `${course.title} - ${exercise.title}`,
    solution: exercise.hints[exercise.hints.length - 1] ?? "Compare ton travail avec les objectifs du cours.",
    explanation: exercise.context ?? course.subtitle ?? "Correction liée au cours à la demande.",
    reasoning: (exercise.expectedWork ?? course.objectives).join(" / "),
    commonTraps: exercise.frequentMistakes,
    howToTest: exercise.expectedWork ?? ["Vérifie que ton travail répond à la consigne."],
    courseId: course.id,
    courseTitle: course.title,
    domain: course.domain,
    difficulty: exercise.difficulty,
    sourceKind: "course" as const,
  })),
);

export function CorrectionsBrowser({ corrections }: { corrections: Correction[] }) {
  const allCorrections: CorrectionItem[] = useMemo(
    () => [...corrections.map((correction) => ({ ...correction, sourceKind: "week" as const })), ...courseCorrections],
    [corrections],
  );
  const [query, setQuery] = useState("");
  const [focusedId] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const focus = new URLSearchParams(window.location.search).get("focus");
    return allCorrections.some((correction) => correction.id === focus) ? focus : null;
  });
  const [day, setDay] = useState(() => {
    if (typeof window === "undefined") return "all";
    const focus = new URLSearchParams(window.location.search).get("focus");
    const target = allCorrections.find((correction) => correction.id === focus);
    return target?.day ? String(target.day) : "all";
  });
  const [courseId, setCourseId] = useState("all");
  const [domain, setDomain] = useState<CourseDomain | "all">("all");
  const [difficulty, setDifficulty] = useState("all");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (!focusedId) return;
    window.setTimeout(() => {
      document.getElementById(focusedId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }, [focusedId]);

  const filtered = useMemo(() => {
    if (focusedId && !showAll && !query.trim()) {
      const target = allCorrections.find((correction) => correction.id === focusedId);
      return target ? [target] : [];
    }

    const normalized = query.trim().toLowerCase();
    return allCorrections.filter((correction) => {
      const matchesDay = day === "all" || String(correction.day) === day;
      const matchesCourse = courseId === "all" || correction.courseId === courseId;
      const matchesDomain = domain === "all" || correction.domain === domain;
      const matchesDifficulty = difficulty === "all" || correction.difficulty === difficulty;
      const matchesQuery =
        !normalized ||
        correction.id.toLowerCase().includes(normalized) ||
        correction.title.toLowerCase().includes(normalized) ||
        correction.solution.toLowerCase().includes(normalized) ||
        correction.explanation.toLowerCase().includes(normalized) ||
        correction.courseTitle?.toLowerCase().includes(normalized);
      return matchesDay && matchesCourse && matchesDomain && matchesDifficulty && matchesQuery;
    });
  }, [allCorrections, courseId, day, difficulty, domain, focusedId, query, showAll]);

  const focusedCorrection = focusedId ? allCorrections.find((correction) => correction.id === focusedId) : null;

  return (
    <div className="space-y-5">
      {focusedCorrection && !showAll ? (
        <div className="rounded-lg border border-accent bg-surface p-4 shadow-sm">
          <p className="text-sm font-semibold text-foreground">Correction ouverte : {focusedCorrection.title}</p>
          <button type="button" onClick={() => setShowAll(true)} className="interactive-button mt-3 inline-flex h-9 items-center rounded-md border border-line bg-surface px-3 text-sm font-medium hover:bg-surface-muted">
            Voir toutes les corrections
          </button>
        </div>
      ) : null}

      <div className="rounded-lg border border-line bg-surface p-4 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_190px_190px_180px_160px]">
          <label className="relative block">
            <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input value={query} onChange={(event) => { setQuery(event.target.value); setShowAll(true); }} className="field-control h-11 w-full rounded-md border pl-10 pr-3 text-sm outline-none" placeholder="Chercher titre, cours, commande..." />
          </label>
          <select value={courseId} onChange={(event) => { setCourseId(event.target.value); setShowAll(true); }} className="field-control h-11 rounded-md border px-3 text-sm outline-none">
            <option value="all">Tous les cours</option>
            {courses.map((course) => <option key={course.id} value={course.id}>{course.title}</option>)}
          </select>
          <select value={domain} onChange={(event) => { setDomain(event.target.value as CourseDomain | "all"); setShowAll(true); }} className="field-control h-11 rounded-md border px-3 text-sm outline-none">
            <option value="all">Tous domaines</option>
            {Object.entries(domainLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <select value={difficulty} onChange={(event) => { setDifficulty(event.target.value); setShowAll(true); }} className="field-control h-11 rounded-md border px-3 text-sm outline-none">
            <option value="all">Toute difficulté</option>
            <option value="facile">Facile</option>
            <option value="moyen">Moyen</option>
            <option value="difficile">Difficile</option>
            <option value="bonus">Bonus</option>
          </select>
          <select value={day} onChange={(event) => { setDay(event.target.value); setShowAll(true); }} className="field-control h-11 rounded-md border px-3 text-sm outline-none">
            <option value="all">Tous les jours</option>
            {[1, 2, 3, 4, 5, 6].map((item) => <option key={item} value={String(item)}>Jour {item}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((correction) => (
          <CorrectionPanel key={correction.id} correction={correction} defaultRevealed={correction.id === focusedId} highlighted={correction.id === focusedId} />
        ))}
      </div>
    </div>
  );
}