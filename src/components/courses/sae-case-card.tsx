import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import Link from "next/link";
import { domainLabels } from "@/content/courses";
import type { SaeCase } from "@/content/courses/types";

export function SaeCaseCard({ saeCase }: { saeCase: SaeCase }) {
  return (
    <Link
      href={`/sae/${saeCase.slug}`}
      className="content-card group flex h-full flex-col rounded-lg border border-line bg-surface p-5 shadow-sm hover:border-accent"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-10 place-items-center rounded-md bg-accent-soft text-accent-strong">
          <BriefcaseBusiness size={19} aria-hidden="true" />
        </span>
        <span className="rounded-md bg-surface-muted px-2 py-1 font-mono text-xs text-muted-foreground">
          {saeCase.semester}
        </span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-foreground">{saeCase.title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{saeCase.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {saeCase.domains.slice(0, 3).map((domain) => (
          <span key={domain} className="rounded-md border border-line px-2 py-1 text-xs text-muted-foreground">
            {domainLabels[domain]}
          </span>
        ))}
      </div>
      <div className="mt-auto pt-5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent-strong group-hover:text-accent">
          Préparer ce cas
          <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
