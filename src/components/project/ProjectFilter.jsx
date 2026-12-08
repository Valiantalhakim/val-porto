"use client";

import { Filter } from "lucide-react";
import { filters } from "./projectData";

export default function ProjectFilter({ activeFilter, visibleCount, onFilterChange }) {
  return (
    <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <div className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-sky-100/80">
          <Filter className="h-4 w-4 text-sky-300" />
          Project Filter
        </div>
        <p className="mt-2 text-sm text-slate-400">
          Showing {visibleCount} project{visibleCount === 1 ? "" : "s"}.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 lg:justify-end">
        {filters.map((filter) => {
          const isActive = activeFilter === filter;

          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => onFilterChange(filter)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-white/70 bg-white text-slate-950"
                  : "border-white/10 bg-white/[0.045] text-slate-100 hover:border-sky-300/35 hover:bg-sky-300/10"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>
    </div>
  );
}
