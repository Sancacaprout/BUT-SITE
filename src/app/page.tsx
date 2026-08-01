import { ArrowRight, BookOpen, CheckCircle2, Clock, FileText, GraduationCap, Sparkles } from "lucide-react";
import Link from "next/link";
import { CourseCard } from "@/components/courses/course-card";
import { SaeCaseCard } from "@/components/courses/sae-case-card";
import { getRecommendedCourses, getShortCourses } from "@/content/courses";
import { saeCases } from "@/content/sae-cases";

export default function Home() {
  const recommended = getRecommendedCourses().slice(0, 3);
  const quick = getShortCourses().slice(0, 4);

  return (
    <div>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 lg:px-6">
          <div className="max-w-4xl">
            <p className="font-mono text-sm text-accent-strong">BUT Informatique à la demande</p>
            <h1 className="mt-3 text-5xl font-semibold tracking-normal text-foreground">
              Choisis un cours et apprends maintenant
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
              Lance une notion précise quand tu as le temps : terminal, Python, CSV, SQL, HTTP, UX ou préparation SAE.
              Les anciennes semaines restent disponibles, mais le cœur du site devient une bibliothèque interactive.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/learn" className="interactive-button inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-accent-contrast hover:bg-accent-hover">
              <BookOpen size={18} aria-hidden="true" />
              Lancer un cours
            </Link>
            <Link href="/sae" className="interactive-button inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-background px-4 text-sm font-semibold hover:bg-surface-muted">
              <Sparkles size={18} aria-hidden="true" />
              Me préparer aux SAE
            </Link>
            <Link href="/dashboard" className="interactive-button inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-background px-4 text-sm font-semibold hover:bg-surface-muted">
              <CheckCircle2 size={18} aria-hidden="true" />
              Reprendre où j&apos;en étais
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-6">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-sm text-muted-foreground">Recommandé</p>
            <h2 className="text-2xl font-semibold text-foreground">Cours pour démarrer proprement</h2>
          </div>
          <Link href="/learn" className="inline-flex items-center gap-2 text-sm font-semibold text-accent-strong hover:text-accent">
            Tous les cours
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {recommended.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-8 lg:px-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <QuickLink href="/learn" icon={BookOpen} title="Cours courts" text="Des modules de 10 à 35 minutes." />
          <QuickLink href="/catalog" icon={FileText} title="Catalogue" text="Tous les cours par domaine." />
          <QuickLink href="/sae" icon={GraduationCap} title="Préparation SAE" text="Cas pratiques inspirés et reformulés." />
          <QuickLink href="/review" icon={Clock} title="Points faibles" text="Réviser ce qui bloque." />
          <QuickLink href="/week" icon={ArrowRight} title="Ancien parcours" text="Semaines gardées en compatibilité." />
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 lg:px-6">
          <div className="mb-5">
            <p className="font-mono text-sm text-muted-foreground">Mode pas le temps</p>
            <h2 className="text-2xl font-semibold text-foreground">J&apos;ai 10 à 20 minutes</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {quick.map((course) => (
              <Link key={course.id} href={`/learn/${course.slug}`} className="interactive-button rounded-lg border border-line bg-background p-4 hover:bg-surface-muted">
                <p className="font-semibold text-foreground">{course.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{course.estimatedMinutes} min</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 lg:px-6">
        <div className="mb-5">
          <p className="font-mono text-sm text-muted-foreground">Projets réalistes</p>
          <h2 className="text-2xl font-semibold text-foreground">Préparation SAE</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {saeCases.slice(0, 3).map((saeCase) => (
            <SaeCaseCard key={saeCase.id} saeCase={saeCase} />
          ))}
        </div>
      </section>
    </div>
  );
}

function QuickLink({ href, icon: Icon, title, text }: { href: string; icon: typeof BookOpen; title: string; text: string }) {
  return (
    <Link href={href} className="content-card group rounded-lg border border-line bg-surface p-5 shadow-sm hover:border-accent">
      <div className="flex items-center justify-between gap-3">
        <span className="grid size-10 place-items-center rounded-md bg-accent-soft text-accent-strong">
          <Icon size={20} aria-hidden="true" />
        </span>
        <ArrowRight size={17} className="text-muted-foreground transition group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
    </Link>
  );
}