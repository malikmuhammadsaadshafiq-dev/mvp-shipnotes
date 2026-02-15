'use client'

import { useState } from 'react'
import { 
  ChevronDown, 
  Trash2, 
  AlertTriangle, 
  GitCommit, 
  Calendar,
  Tag
} from 'lucide-react'
import { cn, formatDate, truncate } from '@/lib/utils'

interface Commit {
  hash: string
  message: string
  type: 'feat' | 'fix' | 'docs' | 'style' | 'refactor' | 'test' | 'chore'
  scope?: string
}

interface Changelog {
  id: string
  version: string
  date: string
  summary: string
  commits: Commit[]
  breakingChanges: boolean
  categoryCounts: {
    features: number
    fixes: number
    docs: number
    other: number
  }
}

interface ChangelogCardProps {
  changelog: Changelog
  onDelete: (id: string) => void
}

export function ChangelogCard({ changelog, onDelete }: ChangelogCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => {
      onDelete(changelog.id)
    }, 150)
  }

  const typeColors: Record<string, string> = {
    feat: 'text-accent bg-accent/10',
    fix: 'text-success bg-success/10',
    docs: 'text-text-secondary bg-bg-hover',
    style: 'text-text-secondary bg-bg-hover',
    refactor: 'text-warning bg-warning/10',
    test: 'text-text-secondary bg-bg-hover',
    chore: 'text-text-secondary bg-bg-hover',
  }

  return (
    <div 
      className={cn(
        'group bg-bg-raised border border-border-default rounded-lg overflow-hidden interactive',
        isDeleting && 'opacity-0 scale-95'
      )}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Tag className="w-4 h-4 text-accent" />
              <h3 className="font-semibold text-text-primary text-balance">
                {changelog.version}
              </h3>
              {changelog.breakingChanges && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-error/10 text-error">
                  <AlertTriangle className="w-3 h-3" />
                  Breaking
                </span>
              )}
            </div>
            
            <p className="text-sm text-text-secondary mb-3 line-clamp-2">
              {truncate(changelog.summary, 120)}
            </p>
            
            <div className="flex items-center gap-4 text-xs text-text-tertiary font-tabular">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(changelog.date)}
              </span>
              <span className="flex items-center gap-1">
                <GitCommit className="w-3.5 h-3.5" />
                {changelog.commits.length} commits
              </span>
              <div className="flex items-center gap-2">
                {changelog.categoryCounts.features > 0 && (
                  <span className="text-accent">{changelog.categoryCounts.features} features</span>
                )}
                {changelog.categoryCounts.fixes > 0 && (
                  <span className="text-success">{changelog.categoryCounts.fixes} fixes</span>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 text-text-secondary hover:text-text-primary hover:bg-bg-hover rounded interactive"
            >
              <ChevronDown className={cn('w-4 h-4 transition-transform', isExpanded && 'rotate-180')} />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 text-text-secondary hover:text-error hover:bg-error/10 rounded interactive opacity-0 group-hover:opacity-100"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      {isExpanded && (
        <div className="border-t border-border-default px-4 py-3 bg-bg-base/50 animate-fade-in">
          <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
            Commits
          </h4>
          <div className="space-y-2">
            {changelog.commits.map((commit) => (
              <div key={commit.hash} className="flex items-start gap-3 text-sm">
                <span className={cn(
                  'px-2 py-0.5 rounded text-xs font-medium shrink-0',
                  typeColors[commit.type] || typeColors.chore
                )}>
                  {commit.type}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-text-primary truncate">{commit.message}</p>
                  <p className="text-text-tertiary text-xs font-tabular">{commit.hash.slice(0, 7)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}