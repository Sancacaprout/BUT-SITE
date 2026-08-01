import { ArrowRight, CheckCircle2, FileText, Lightbulb, PackageCheck } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/content/courses";
import { getSaeCaseBySlug, saeCases } from "@/content/sae-cases";

export function generateStaticParams() {
  return saeCases.map((saeCase) => ({ saeSlug: saeCase.slug }));
}

export default async function SaeDetailPage({ params }: { params: Promise<{ saeSlug: string }> }) {
  const { saeSlug } = await params;
  const saeCase = getSaeCaseBySlug(saeSlug);

  if (!saeCase) {
    notFound();
  }

  const recommendedCourses = saeCase.recommendedCourses.map(getCourseBySlug).filter(Boolean);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-6">
      <section className="rounded-lg border border-line bg-surface p-6 shadow-sm">
        <p className="font-mono text-sm text-accent-strong">Cas pratique {saeCase.semester}</p>
        <h1 className="mt-2 text-4xl font-semibold text-foreground">{saeCase.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">{saeCase.summary}</p>
        <p className="mt-4 rounded-md border border-warning/35 bg-warning-soft p-3 text-sm leading-6 text-foreground">
          {saeCase.sourceInspiration} Le contenu est volontairement reformulé pour l&apos;entraînement.
        </p>
      </section>

      <section className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-5">
          <Block icon={Lightbulb} title="Compétences travaillées" items={saeCase.skills} />
          <Block icon={PackageCheck} title="Mini-projet guidé" items={[saeCase.trainingProject.brief, ...saeCase.trainingProject.steps]} ordered />
          <Block icon={FileText} title="Livrables d'entraînement" items={saeCase.trainingProject.deliverables} />
          <Block icon={CheckCircle2} title="Grille de réussite" items={saeCase.trainingProject.successCriteria} />
          <Block icon={Lightbulb} title="Pièges fréquents" items={saeCase.trainingProject.frequentTraps} />
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg border border-line bg-surface p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-foreground">Cours à faire avant</h2>
            <div className="mt-3 space-y-2">
              {recommendedCourses.map((course) =>
                course ? (
                  <Link key={course.id} href={`/learn/${course.slug}`} className="interactive-button flex items-center justify-between gap-3 rounded-md bg-surface-muted px-3 py-2 text-sm hover:bg-accent-soft">
                    <span>{course.title}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                ) : null,
              )}
            </div>
          </div>

          <div className="rounded-lg border border-line bg-surface p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-foreground">Extension bonus</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
              {saeCase.trainingProject.bonus.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}

function Block({
  icon: Icon,
  title,
  items,
  ordered = false,
}: {
  icon: typeof CheckCircle2;
  title: string;
  items: string[];
  ordered?: boolean;
}) {
  const List = ordered ? "ol" : "ul";
  return (
    <section className="rounded-lg border border-line bg-surface p-5 shadow-sm">
      <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
        <Icon size={19} aria-hidden="true" />
        {title}
      </h2>
      <List className={`mt-4 space-y-2 text-sm leading-6 text-muted-foreground ${ordered ? "list-decimal pl-5" : ""}`}>
        {items.map((item) => (
          <li key={item}>{ordered ? item : `• ${item}`}</li>
        ))}
      </List>
    </section>
  );
}
