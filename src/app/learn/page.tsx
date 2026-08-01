import { ArrowRight, BookOpen, Clock, Sparkles } from "lucide-react";
import Link from "next/link";
import { CourseGrid } from "@/components/courses/course-grid";
import { CourseCard } from "@/components/courses/course-card";
import { getRecommendedCourses, getShortCourses } from "@/content/courses";

export default function LearnPage() {
  const recommended = getRecommendedCourses().slice(0, 3);
  const shortCourses = getShortCourses().slice(0, 4);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-6">
      <section className="rounded-lg border border-line bg-surface p-6 shadow-sm">
        <p className="font-mono text-sm text-accent-strong">Cours à la demande</p>
        <h1 className="mt-3 text-4xl font-semibold text-foreground">Choisis un cours et apprends maintenant</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
          Le site n&apos;est plus centré sur un planning rigide. Lance une notion précise, pratique directement, puis garde
          les corrections séparées pour éviter le spoil.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="#catalogue" className="interactive-button inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-accent-contrast hover:bg-accent-hover">
            <BookOpen size={18} aria-hidden="true" />
            Parcourir les cours
          </Link>
          <Link href="/sae" className="interactive-button inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line bg-background px-4 text-sm font-semibold hover:bg-surface-muted">
            <Sparkles size={18} aria-hidden="true" />
            Me préparer aux SAE
          </Link>
          <Link href="/dashboard" className="interactive-button inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line bg-background px-4 text-sm font-semibold hover:bg-surface-muted">
            <ArrowRight size={18} aria-hidden="true" />
            Reprendre
          </Link>
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-sm text-muted-foreground">Recommandés</p>
            <h2 className="text-2xl font-semibold text-foreground">Pour bien démarrer</h2>
          </div>
          <Link href="/catalog" className="text-sm font-semibold text-accent-strong hover:text-accent">
            Catalogue complet
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {recommended.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-lg border border-line bg-surface p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-md bg-accent-soft text-accent-strong">
            <Clock size={18} aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Mode pas le temps</h2>
            <p className="text-sm text-muted-foreground">Des cours courts quand tu as 10 à 20 minutes.</p>
          </div>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {shortCourses.map((course) => (
            <Link key={course.id} href={`/learn/${course.slug}`} className="interactive-button rounded-md border border-line bg-background p-3 hover:bg-surface-muted">
              <p className="text-sm font-semibold text-foreground">{course.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{course.estimatedMinutes} min</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="catalogue" className="mt-8">
        <div className="mb-4">
          <p className="font-mono text-sm text-muted-foreground">Bibliothèque interactive</p>
          <h2 className="text-2xl font-semibold text-foreground">Tous les cours</h2>
        </div>
        <CourseGrid />
      </section>
    </div>
  );
}
