"use client";

import { useState, type ReactNode } from "react";
import { projectCategories, projects, type ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/utils";

type Filter = "all" | ProjectCategory;

/** Only categories that actually contain work are offered: no empty filters. */
const filters: { id: Filter; label: string; count: number }[] = [
  { id: "all" as const, label: "Everything", count: projects.length },
  ...projectCategories.map((category) => ({
    id: category.id,
    label: category.label,
    count: projects.filter((project) => project.categories.includes(category.id)).length,
  })),
].filter((filter) => filter.count > 0);

/** The category filter. The project spreads themselves are rendered on the server and passed in. */
export default function WorkArchive({ entries }: { entries: { slug: string; spread: ReactNode }[] }) {
  const [active, setActive] = useState<Filter>("all");
  const visible = projects.filter((project) => active === "all" || project.categories.includes(active));
  const shown = new Set(visible.map((project) => project.slug));

  return (
    <div className="surface-light bg-background pb-section">
      <div className="shell">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-x-7 gap-y-1 border-t border-line pt-4">
          {filters.map((filter) => {
            const selected = filter.id === active;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(filter.id)}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center text-body font-semibold tracking-[-0.02em] transition-colors",
                  selected ? "text-foreground" : "text-subtle hover:text-foreground"
                )}
              >
                <span className={cn("link-quiet", selected && "bg-[length:100%_1px]")}>{filter.label}</span>
                <sup className="ml-1 font-mono text-[0.6875rem] font-normal">{filter.count}</sup>
              </button>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        </p>
      </div>

      <ul className="mt-10 flex flex-col gap-[clamp(5rem,9vw,11rem)] md:mt-14">
        {entries.map((entry) => (
          <li key={entry.slug} hidden={!shown.has(entry.slug)}>
            {entry.spread}
          </li>
        ))}
      </ul>
    </div>
  );
}
