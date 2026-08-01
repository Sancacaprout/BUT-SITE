import { ShieldCheck } from "lucide-react";
import { getAllCorrections } from "@/content/weeks";
import { CorrectionsBrowser } from "@/components/learning/corrections-browser";

export default function CorrectionsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-6">
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <p className="font-mono text-sm text-accent-strong">Corrections</p>
          <h1 className="mt-2 text-4xl font-semibold text-foreground">Corrections</h1>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-muted-foreground">
            Retrouve les solutions des anciennes semaines et des nouveaux cours à la demande, avec filtres par cours, domaine et difficulté.
          </p>
        </div>
        <aside className="rounded-lg border border-line bg-amber-soft p-5 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <ShieldCheck size={18} aria-hidden="true" />
            Conseil
          </div>
          <p className="mt-3 text-sm leading-6 text-foreground">
            Essaie avant de comparer ta réponse avec la correction.
          </p>
        </aside>
      </section>

      <section className="mt-8">
        <CorrectionsBrowser corrections={getAllCorrections()} />
      </section>
    </div>
  );
}
