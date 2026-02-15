"use client";

import { Release, formatDate } from "@/lib/utils";
import { Trash2, GitCommit, AlertTriangle } from "lucide-react";

interface ReleaseCardProps {
  release: Release;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

export function ReleaseCard({ release, onDelete, isDeleting }: ReleaseCardProps) {
  const categoryColors = {
    added: "bg-success/10 text-success",
    changed: "bg-accent/10 text-accent",
    deprecated: "bg-warning/10 text-warning",
    removed: "bg-error/10 text-error",
    fixed: "bg-success/10 text-success",
    security: "bg-error/10 text-error",
  };

  return (
    <article 
      className={`bg-bg-raised border border-border-default rounded-lg p-6 interactive hover:border-border-strong transition-all ${isDeleting ? 'opacity-0 scale-95' : 'opacity-100'}`}
      style={{ transitionDuration: isDeleting ? '300ms' : '150ms' }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-text-primary">{release.title}</h3>
            <span className="font-mono text-sm text-text-tertiary">{release.version}</span>
            {release.breakingChanges && (
              <span className="flex items-center gap-1 px-2 py-0.5 bg-error/10 text-error text-xs font-medium rounded-full">
                <AlertTriangle size={12} />
                Breaking
              </span>
            )}
          </div>
          <p className="text-text-secondary text-sm mb-3 max-w-prose">{release.summary}</p>
          <div className="flex items-center gap-4 text-xs text-text-tertiary">
            <span>{formatDate(release.date)}</span>
            <span className="flex items-center gap-1">
              <GitCommit size={12} />
              {release.commits.length} commits
            </span>
          </div>
        </div>
        
        <button
          onClick={() => onDelete(release.id)}
          className="p-2 text-text-tertiary hover:text-error hover:bg-error/10 rounded-md interactive focus-ring"
          aria-label="Delete release"
        >
          <Trash2 size={18} />
        </button>
      </div>
      
      {Object.entries(release.categories).length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border-default">
          {Object.entries(release.categories).map(([category, items]) => (
            items && items.length > 0 && (
              <span
                key={category}
                className={`px-2 py-1 rounded-md text-xs font-medium ${categoryColors[category as keyof typeof categoryColors] || 'bg-bg-overlay text-text-secondary'}`}
              >
                {category}: {items.length}
              </span>
            )
          ))}
        </div>
      )}
    </article>
  );
}