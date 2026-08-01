import { AlertTriangle, BookOpen, ShieldCheck } from "lucide-react";
import { SaeCaseCard } from "@/components/courses/sae-case-card";
import { saeCases } from "@/content/sae-cases";

export default function SaePage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-6">
      <section className="rounded-lg border border-line bg-surface p-6 shadow-sm">
        <p className="font-mono text-sm text-accent-strong">Préparation SAE</p>
        <h1 className="mt-2 text-4xl font-semibold text-foreground">S&apos;entraîner aux projets évalués sans recopier les sujets</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
          Une SAE mélange cours, compétences, livrables et démonstration. Ici, les cas sont reformulés pour t&apos;entraîner
          proprement, sans publier d&apos;informations sensibles ou logistiques.
        </p>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <Info icon={BookOpen} title="Cours avant projet" text="Chaque cas liste les notions à apprendre avant de te lancer." />
          <Info icon={ShieldCheck} title="Contenu sécurisé" text="Les sujets officiels servent d'inspiration, pas de copie publique." />
          <Info icon={AlertTriangle} title="Pièges fréquents" text="Chaque cas te montre où les débutants perdent du temps." />
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-4">
          <p className="font-mono text-sm text-muted-foreground">Cas pratiques</p>
          <h2 className="text-2xl font-semibold text-foreground">Choisis une préparation réaliste</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {saeCases.map((saeCase) => (
            <SaeCaseCard key={saeCase.id} saeCase={saeCase} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Info({ icon: Icon, title, text }: { icon: typeof BookOpen; title: string; text: string }) {
  return (
    <div className="rounded-md border border-line bg-background p-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Icon size={17} aria-hidden="true" />
        {title}
      </div>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
    </div>
  );
}
