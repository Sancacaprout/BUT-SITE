"use client";

import { Search, TimerReset } from "lucide-react";
import { useMemo, useState } from "react";
import { courses, domainLabels, levelLabels } from "@/content/courses";
import type { CourseDomain, CourseLevel } from "@/content/courses/types";
import { CourseCard } from "@/components/courses/course-card";
import { useProgress } from "@/lib/progress/progress-store";

const domains: Array<CourseDomain | "all"> = ["all", "fondations", "developpement", "systemes", "donnees", "web", "reseaux", "ux", "sae"];
const levels: Array<CourseLevel | "all"> = ["all", "debutant", "intermediaire", "avance"];

export function CourseGrid() {
  const { state } = useProgress();
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState<CourseDomain | "all">("all");
  const [level, setLevel] = useState<CourseLevel | "all">("all");
  const [shortOnly, setShortOnly] = useState(false);
  const [reviewOnly, setReviewOnly] = useState(false);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return courses.filter((course) => {
      const inReview = course.exercises.some((exercise) => ["review", "stuck"].includes(state.exercises[exercise.id] ?? ""));
      const haystack = `${course.title} ${course.subtitle} ${course.skills.join(" ")} ${domainLabels[course.domain]}`.toLowerCase();
      return (
        (!normalized || haystack.includes(normalized)) &&
        (domain === "all" || course.domain === domain) &&
        (level === "all" || course.level === level) &&
        (!shortOnly || course.estimatedMinutes <= 20) &&
        (!reviewOnly || inReview)
      );
    });
  }, [domain, level, query, reviewOnly, shortOnly, state.exercises]);

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-line bg-surface p-4 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_220px_180px_auto_auto]">
          <label className="field-control flex h-11 items-center gap-2 rounded-md border px-3">
            <Search size={17} className="text-muted-foreground" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent outline-none"
              placeholder="Chercher terminal, CSV, SQL, UX..."
            />
          </label>

          <select value={domain} onChange={(event) => setDomain(event.target.value as CourseDomain | "all")} className="field-control h-11 rounded-md border px-3">
            {domains.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "Tous les domaines" : domainLabels[item]}
              </option>
            ))}
          </select>

          <select value={level} onChange={(event) => setLevel(event.target.value as CourseLevel | "all")} className="field-control h-11 rounded-md border px-3">
            {levels.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "Tous niveaux" : levelLabels[item]}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShortOnly((current) => !current)}
            className={`interactive-button inline-flex h-11 items-center justify-center gap-2 rounded-md border px-3 text-sm font-semibold ${
              shortOnly ? "bg-accent text-accent-contrast" : "border-line bg-surface-muted text-foreground"
            }`}
          >
            <TimerReset size={16} aria-hidden="true" />
            10-20 min
          </button>

          <button
            type="button"
            onClick={() => setReviewOnly((current) => !current)}
            className={`interactive-button inline-flex h-11 items-center justify-center rounded-md border px-3 text-sm font-semibold ${
              reviewOnly ? "bg-warning text-white" : "border-line bg-surface-muted text-foreground"
            }`}
          >
            À revoir
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      {!filtered.length ? (
        <div className="rounded-lg border border-line bg-surface p-6 text-sm text-muted-foreground">
          Aucun cours ne correspond à ces filtres. Essaie un domaine plus large ou enlève le filtre révision.
        </div>
      ) : null}
    </div>
  );
}
