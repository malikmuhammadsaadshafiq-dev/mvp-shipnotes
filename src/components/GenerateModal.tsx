'use client'

import { useState } from 'react'
import { X, Loader2, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { askAI } from '@/lib/ai'

interface GenerateModalProps {
  isOpen: boolean
  onClose: () => void
  onGenerate: (changelog: any) => void
}

export function GenerateModal({ isOpen, onClose, onGenerate }: GenerateModalProps) {
  const [fromTag, setFromTag] = useState('')
  const [toTag, setToTag] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!isOpen) return null

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!fromTag.trim()) newErrors.fromTag = 'Starting tag is required'
    if (!toTag.trim()) newErrors.toTag = 'Ending tag is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsLoading(true)
    try {
      const mockCommits = [
        'feat(auth): add OAuth2 support for GitHub and Google providers',
        'fix(memory): resolve leak in websocket connection handler',
        'refactor(api): consolidate error handling middleware',
        'feat(dashboard): implement real-time analytics widgets',
        'fix(security): patch SQL injection vulnerability in search',
        'docs(readme): update installation instructions',
        'feat(export): add PDF generation for reports',
        'chore(deps): upgrade Next.js to version 14.2',
        'fix(ui): correct alignment issues in mobile navigation',
        'breaking(config): rename environment variables for consistency',
      ]

      const systemPrompt = `You are a changelog generator. Analyze the following git commits and categorize them according to conventional commit standards. 
      Identify breaking changes and suggest a semantic version bump. Return ONLY a JSON object with this structure:
      {
        "version": "suggested semantic version",
        "summary": "human readable summary paragraph",
        "breakingChanges": boolean,
        "commits": [
          {"hash": "abc1234", "type": "feat|fix|docs|style|refactor|test|chore", "message": "commit message", "scope": "optional scope"}
        ],
        "categoryCounts": {"features": number, "fixes": number, "docs": number, "other": number}
      }`

      const prompt = `Generate a changelog between tags ${fromTag} and ${toTag}. Commits:\n${mockCommits.join('\n')}`

      const result = await askAI(prompt, systemPrompt)
      
      const jsonMatch = result.match(/```json\n?([\s\S]*?)\n?```/) || result.match(/{[\s\S]*}/)
      const jsonStr = jsonMatch ? jsonMatch[1] || jsonMatch[0] : result
      const parsed = JSON.parse(jsonStr)

      const newChangelog = {
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
        ...parsed,
      }

      onGenerate(newChangelog)
      onClose()
    } catch (error) {
      setErrors({ submit: 'Failed to generate changelog. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-bg-raised border border-border-default rounded-lg shadow-xl animate-slide-up">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border-default">
          <h2 className="font-semibold text-text-primary">Generate Changelog</h2>
          <button onClick={onClose} className="p-1 hover:bg-bg-hover rounded interactive">
            <X className="w-4 h-4 text-text-secondary" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">
              From Tag
            </label>
            <input
              type="text"
              value={fromTag}
              onChange={(e) => setFromTag(e.target.value)}
              placeholder="e.g., v2.3.0"
              className={cn(
                'w-full h-9 px-3 bg-transparent border rounded-md text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none interactive',
                errors.fromTag 
                  ? 'border-error focus:border-error' 
                  : 'border-border-default focus:border-accent'
              )}
            />
            {errors.fromTag && (
              <p className="mt-1.5 text-xs text-error">{errors.fromTag}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">
              To Tag
            </label>
            <input
              type="text"
              value={toTag}
              onChange={(e) => setToTag(e.target.value)}
              placeholder="e.g., v2.4.0"
              className={cn(
                'w-full h-9 px-3 bg-transparent border rounded-md text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none interactive',
                errors.toTag 
                  ? 'border-error focus:border-error' 
                  : 'border-border-default focus:border-accent'
              )}
            />
            {errors.toTag && (
              <p className="mt-1.5 text-xs text-error">{errors.toTag}</p>
            )}
          </div>

          {errors.submit && (
            <p className="text-xs text-error bg-error/10 p-2 rounded">{errors.submit}</p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-hover rounded interactive"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-1.5 bg-accent hover:bg-accent-hover text-black text-sm font-semibold rounded interactive disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}