import { CourseCard } from "@/components/courses/course-card";
import { courses, domainLabels } from "@/content/courses";
import type { CourseDomain } from "@/content/courses/types";

const domainOrder: CourseDomain[] = ["fondations", "developpement", "systemes", "donnees", "web", "reseaux", "ux", "cyber", "sae"];

export default function CatalogPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-6">
      <section>
        <p className="font-mono text-sm text-accent-strong">Catalogue</p>
        <h1 className="mt-2 text-4xl font-semibold text-foreground">Tous les cours par domaine</h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-muted-foreground">
          Parcours le contenu par notions : fondations, développement, données, web, réseaux, UX et préparation SAE.
        </p>
      </section>

      <div className="mt-8 space-y-10">
        {domainOrder.map((domain) => {
          const items = courses.filter((course) => course.domain === domain);
          if (!items.length) return null;
          return (
            <section key={domain}>
              <div className="mb-4 flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-sm text-muted-foreground">{items.length} cours</p>
                  <h2 className="text-2xl font-semibold text-foreground">{domainLabels[domain]}</h2>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {items.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
