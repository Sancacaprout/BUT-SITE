import { Library } from "lucide-react";
import Link from "next/link";
import { courses, domainLabels } from "@/content/courses";
import { getAllSheets } from "@/content/weeks";

export default function LibraryPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-6">
      <section>
        <p className="font-mono text-sm text-accent-strong">Fiches de révision</p>
        <h1 className="mt-2 text-4xl font-semibold text-foreground">Retenir les notions, pas les semaines</h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-muted-foreground">
          Les fiches sont maintenant pensées comme des rappels de notions. Les anciennes fiches restent disponibles plus bas.
        </p>
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {courses.slice(0, 18).map((course) => (
          <article id={`${course.id}-sheet`} key={course.id} className="content-card rounded-lg border border-line bg-surface p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Library size={18} className="text-accent" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-foreground">{course.title}</h2>
            </div>
            <p className="mt-2 rounded-md bg-accent-soft px-2 py-1 text-xs font-semibold text-accent-strong">{domainLabels[course.domain]}</p>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-muted-foreground">
              {course.recap.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <Link href={`/learn/${course.slug}`} className="interactive-button mt-4 inline-flex h-9 items-center rounded-md border border-line bg-background px-3 text-sm font-semibold hover:bg-surface-muted">
              Revoir le cours
            </Link>
          </article>
        ))}
      </section>

      <section className="mt-10">
        <div className="mb-4">
          <p className="font-mono text-sm text-muted-foreground">Compatibilité</p>
          <h2 className="text-2xl font-semibold text-foreground">Anciennes fiches du parcours semaine</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {getAllSheets().map((sheet) => (
            <article id={sheet.id} key={sheet.id} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <Library size={18} className="text-accent" aria-hidden="true" />
                <h2 className="text-xl font-semibold text-foreground">{sheet.title}</h2>
              </div>
              {sheet.code ? (
                <pre className="mt-4 overflow-x-auto rounded-md border border-line bg-code p-4 text-sm leading-6 text-code-foreground">
                  <code>{sheet.code}</code>
                </pre>
              ) : null}
              <ul className="mt-4 space-y-2 text-sm leading-6 text-muted-foreground">
                {sheet.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}