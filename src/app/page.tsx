'use client'

import { useState, useEffect } from 'react'
import { 
  Plus, 
  Search, 
  ArrowUpDown, 
  FileText,
  TrendingUp,
  AlertCircle,
  GitCommit,
  Download,
  Moon,
  Sun,
  User
} from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { ChangelogCard } from '@/components/ChangelogCard'
import { GenerateModal } from '@/components/GenerateModal'
import { Toast } from '@/components/Toast'
import { cn } from '@/lib/utils'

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

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')
  const [changelogs, setChangelogs] = useState<Changelog[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('shipnotes-changelogs')
    const savedUser = localStorage.getItem('shipnotes-user')
    const savedMode = localStorage.getItem('shipnotes-darkmode')
    
    if (saved) {
      setChangelogs(JSON.parse(saved))
    } else {
      setChangelogs([
        {
          id: '1',
          version: 'v2.4.0',
          date: '2024-03-15',
          summary: 'Major release introducing OAuth2 authentication support with GitHub and Google providers, plus real-time analytics dashboard with customizable widgets.',
          breakingChanges: false,
          categoryCounts: { features: 3, fixes: 2, docs: 1, other: 0 },
          commits: [
            { hash: 'a1b2c3d', type: 'feat', message: 'add OAuth2 support for GitHub and Google providers', scope: 'auth' },
            { hash: 'e4f5g6h', type: 'feat', message: 'implement real-time analytics widgets', scope: 'dashboard' },
            { hash: 'i7j8k9l', type: 'fix', message: 'resolve memory leak in websocket handler', scope: 'memory' },
            { hash: 'm0n1o2p', type: 'docs', message: 'update API reference documentation', scope: 'docs' },
          ]
        },
        {
          id: '2',
          version: 'v2.3.2',
          date: '2024-03-12',
          summary: 'Critical security patch addressing SQL injection vulnerability in the search functionality. Immediate upgrade recommended for all users.',
          breakingChanges: false,
          categoryCounts: { features: 0, fixes: 2, docs: 0, other: 1 },
          commits: [
            { hash: 'q3r4s5t', type: 'fix', message: 'patch SQL injection vulnerability in search', scope: 'security' },
            { hash: 'u6v7w8x', type: 'fix', message: 'correct alignment issues in mobile navigation', scope: 'ui' },
            { hash: 'y9z0a1b', type: 'chore', message: 'bump version to 2.3.2', scope: 'release' },
          ]
        },
        {
          id: '3',
          version: 'v2.3.1',
          date: '2024-03-08',
          summary: 'Hotfix release resolving edge cases in the payment processing module and improving error handling for failed transactions.',
          breakingChanges: false,
          categoryCounts: { features: 0, fixes: 3, docs: 0, other: 0 },
          commits: [
            { hash: 'c2d3e4f', type: 'fix', message: 'handle edge cases in payment processing', scope: 'payments' },
            { hash: 'g5h6i7j', type: 'fix', message: 'improve error messages for failed transactions', scope: 'errors' },
            { hash: 'k8l9m0n', type: 'fix', message: 'validate currency codes before processing', scope: 'validation' },
          ]
        },
        {
          id: '4',
          version: 'v2.3.0',
          date: '2024-03-01',
          summary: 'New export functionality with PDF generation capabilities, redesigned settings page with better organization, and performance improvements across the board.',
          breakingChanges: false,
          categoryCounts: { features: 2, fixes: 1, docs: 1, other: 1 },
          commits: [
            { hash: 'o1p2q3r', type: 'feat', message: 'add PDF generation for reports', scope: 'export' },
            { hash: 's4t5u6v', type: 'feat', message: 'redesign settings page with categories', scope: 'ui' },
            { hash: 'w7x8y9z', type: 'refactor', message: 'optimize database queries for dashboard', scope: 'perf' },
            { hash: 'a0b1c2d', type: 'docs', message: 'add export feature documentation', scope: 'docs' },
          ]
        },
        {
          id: '5',
          version: 'v2.2.0',
          date: '2024-02-20',
          summary: 'Breaking changes in configuration management. Environment variables have been renamed for consistency. Migration guide provided in documentation.',
          breakingChanges: true,
          categoryCounts: { features: 1, fixes: 0, docs: 2, other: 1 },
          commits: [
            { hash: 'e3f4g5h', type: 'feat', message: 'rename environment variables for consistency', scope: 'config' },
            { hash: 'i6j7k8l', type: 'feat', message: 'add configuration validation on startup', scope: 'config' },
            { hash: 'm9n0o1p', type: 'docs', message: 'add migration guide for new config format', scope: 'docs' },
          ]
        },
        {
          id: '6',
          version: 'v2.1.3',
          date: '2024-02-15',
          summary: 'Dependency updates including Next.js 14.2 upgrade with improved build performance and security patches for transitive dependencies.',
          breakingChanges: false,
          categoryCounts: { features: 0, fixes: 0, docs: 0, other: 4 },
          commits: [
            { hash: 'q2r3s4t', type: 'chore', message: 'upgrade Next.js to version 14.2', scope: 'deps' },
            { hash: 'u5v6w7x', type: 'chore', message: 'update tailwindcss to v3.4', scope: 'deps' },
            { hash: 'y8z9a0b', type: 'chore', message: 'patch vulnerabilities in lodash', scope: 'security' },
            { hash: 'c1d2e3f', type: 'chore', message: 'update eslint configuration', scope: 'tooling' },
          ]
        },
        {
          id: '7',
          version: 'v2.1.2',
          date: '2024-02-10',
          summary: 'Bug fixes for the notification system including duplicate email prevention and retry logic for failed webhook deliveries.',
          breakingChanges: false,
          categoryCounts: { features: 0, fixes: 2, docs: 0, other: 0 },
          commits: [
            { hash: 'g4h5i6j', type: 'fix', message: 'prevent duplicate email notifications', scope: 'notifications' },
            { hash: 'k7l8m9n', type: 'fix', message: 'add retry logic for failed webhooks', scope: 'webhooks' },
          ]
        },
        {
          id: '8',
          version: 'v2.1.1',
          date: '2024-02-05',
          summary: 'UI polish and accessibility improvements including better keyboard navigation and screen reader support for modal dialogs.',
          breakingChanges: false,
          categoryCounts: { features: 0, fixes: 3, docs: 1, other: 0 },
          commits: [
            { hash: 'o0p1q2r', type: 'fix', message: 'improve keyboard navigation in modals', scope: 'a11y' },
            { hash: 's3t4u5v', type: 'fix', message: 'add aria labels to icon buttons', scope: 'a11y' },
            { hash: 'w6x7y8z', type: 'fix', message: 'correct color contrast in dark mode', scope: 'ui' },
            { hash: 'a9b0c1d', type: 'docs', message: 'add accessibility statement', scope: 'docs' },
          ]
        },
        {
          id: '9',
          version: 'v2.1.0',
          date: '2024-01-28',
          summary: 'New team collaboration features with shared workspaces, real-time cursor presence, and comment threads on changelog entries.',
          breakingChanges: false,
          categoryCounts: { features: 4, fixes: 1, docs: 0, other: 0 },
          commits: [
            { hash: 'e2f3g4h', type: 'feat', message: 'add shared workspaces for teams', scope: 'collab' },
            { hash: 'i5j6k7l', type: 'feat', message: 'implement real-time cursor presence', scope: 'collab' },
            { hash: 'm8n9o0p', type: 'feat', message: 'add comment threads to changelogs', scope: 'collab' },
            { hash: 'q1r2s3t', type: 'feat', message: 'add user mentions in comments', scope: 'collab' },
            { hash: 'u4v5w6x', type: 'fix', message: 'resolve race condition in websocket sync', scope: 'sync' },
          ]
        },
        {
          id: '10',
          version: 'v2.0.0',
          date: '2024-01-15',
          summary: 'Major version 2.0 with complete UI redesign, new API v2 with breaking changes, and migration to App Router architecture.',
          breakingChanges: true,
          categoryCounts: { features: 5, fixes: 0, docs: 2, other: 1 },
          commits: [
            { hash: 'y7z8a9b', type: 'feat', message: 'migrate to App Router architecture', scope: 'core' },
            { hash: 'c0d1e2f', type: 'feat', message: 'remove deprecated API v1 endpoints', scope: 'api' },
            { hash: 'g3h4i5j', type: 'feat', message: 'redesign UI with new design system', scope: 'ui' },
            { hash: 'k6l7m8n', type: 'feat', message: 'add dark mode support', scope: 'ui' },
            { hash: 'o9p0q1r', type: 'feat', message: 'implement new sidebar navigation', scope: 'ui' },
            { hash: 's2t3u4v', type: 'feat', message: 'add keyboard shortcuts', scope: 'ux' },
            { hash: 'w5x6y7z', type: 'docs', message: 'rewrite getting started guide', scope: 'docs' },
          ]
        },
        {
          id: '11',
          version: 'v1.9.5',
          date: '2024-01-08',
          summary: 'Final 1.x release with bug fixes and performance optimizations. All users should plan migration to 2.0.',
          breakingChanges: false,
          categoryCounts: { features: 0, fixes: 2, docs: 1, other: 0 },
          commits: [
            { hash: 'a8b9c0d', type: 'fix', message: 'optimize bundle size for production', scope: 'perf' },
            { hash: 'e1f2g3h', type: 'fix', message: 'reduce memory usage in long sessions', scope: 'memory' },
            { hash: 'i4j5k6l', type: 'docs', message: 'add migration notice to readme', scope: 'docs' },
          ]
        },
        {
          id: '12',
          version: 'v1.9.4',
          date: '2023-12-20',
          summary: 'Holiday release with improved data export capabilities and CSV format support for changelog downloads.',
          breakingChanges: false,
          categoryCounts: { features: 1, fixes: 1, docs: 0, other: 0 },
          commits: [
            { hash: 'm7n8o9p', type: 'feat', message: 'add CSV export format', scope: 'export' },
            { hash: 'q0r1s2t', type: 'fix', message: 'handle special characters in exports', scope: 'export' },
          ]
        }
      ])
    }
    
    if (savedUser) setUserName(savedUser)
    if (savedMode) setDarkMode(savedMode === 'true')
    
    setTimeout(() => setLoading(false), 800)
  }, [])

  useEffect(() => {
    localStorage.setItem('shipnotes-changelogs', JSON.stringify(changelogs))
  }, [changelogs])

  useEffect(() => {
    localStorage.setItem('shipnotes-user', userName)
  }, [userName])

  useEffect(() => {
    localStorage.setItem('shipnotes-darkmode', darkMode.toString())
  }, [darkMode])

  const filteredChangelogs = changelogs
    .filter(c => 
      c.version.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.summary.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
      if (sortBy === 'version') return b.version.localeCompare(a.version)
      return 0
    })

  const handleDelete = (id: string) => {
    setChangelogs(prev => prev.filter(c => c.id !== id))
    setToast({ message: 'Changelog deleted successfully', type: 'success' })
  }

  const handleGenerate = (changelog: Changelog) => {
    setChangelogs(prev => [changelog, ...prev])
    setToast({ message: 'Changelog generated successfully', type: 'success' })
  }

  const handleExport = () => {
    const data = JSON.stringify(changelogs, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const totalReleases = changelogs.length
  const breakingChanges = changelogs.filter(c => c.breakingChanges).length
  const totalCommits = changelogs.reduce((acc, c) => acc + c.commits.length, 0)
  const avgCommits = totalReleases > 0 ? Math.round(totalCommits / totalReleases) : 0

  const renderHome = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex-1 w-full sm:w-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
          <input
            type="text"
            placeholder="Search changelogs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-80 h-9 pl-9 pr-4 bg-bg-raised border border-border-default rounded-md text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none interactive"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="h-9 px-3 bg-bg-raised border border-border-default rounded-md text-sm text-text-primary focus:border-accent focus:outline-none interactive cursor-pointer"
          >
            <option value="date">Sort by Date</option>
            <option value="version">Sort by Version</option>
          </select>
          
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 h-9 px-4 bg-accent hover:bg-accent-hover text-black text-sm font-semibold rounded-md interactive shadow-lg shadow-accent/25"
          >
            <Plus className="w-4 h-4" />
            Generate
          </button>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-32 bg-bg-raised border border-border-default rounded-lg skeleton" />
          ))}
        </div>
      ) : filteredChangelogs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-12 h-12 rounded-full bg-bg-raised border border-border-default flex items-center justify-center mb-4">
            <FileText className="w-6 h-6 text-text-tertiary" />
          </div>
          <h3 className="text-text-primary font-medium mb-1">No changelogs found</h3>
          <p className="text-text-secondary text-sm mb-4">Get started by generating your first changelog</p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 h-9 px-4 bg-accent hover:bg-accent-hover text-black text-sm font-semibold rounded-md interactive"
          >
            <Plus className="w-4 h-4" />
            Add your first changelog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredChangelogs.map((changelog) => (
            <ChangelogCard 
              key={changelog.id} 
              changelog={changelog} 
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  )

  const renderDashboard = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-bg-raised border border-border-default rounded-lg p-4">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <GitCommit className="w-4 h-4" />
            <span className="text-xs font-medium uppercase tracking-wider">Total Releases</span>
          </div>
          <p className="text-2xl font-semibold text-text-primary font-tabular">{totalReleases}</p>
        </div>
        
        <div className="bg-bg-raised border border-border-default rounded-lg p-4">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <AlertCircle className="w-4 h-4" />
            <span className="text-xs font-medium uppercase tracking-wider">Breaking Changes</span>
          </div>
          <p className="text-2xl font-semibold text-error font-tabular">{breakingChanges}</p>
        </div>
        
        <div className="bg-bg-raised border border-border-default rounded-lg p-4">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs font-medium uppercase tracking-wider">Avg Commits/Release</span>
          </div>
          <p className="text-2xl font-semibold text-text-primary font-tabular">{avgCommits}</p>
        </div>
        
        <div className="bg-bg-raised border border-border-default rounded-lg p-4">
          <div className="flex items-center gap-2 text-text-secondary mb-2">
            <ArrowUpDown className="w-4 h-4" />
            <span className="text-xs font-medium uppercase tracking-wider">Latest Version</span>
          </div>
          <p className="text-2xl font-semibold text-accent font-tabular">
            {changelogs[0]?.version || 'N/A'}
          </p>
        </div>
      </div>

      <div className="bg-bg-raised border border-border-default rounded-lg p-4">
        <h3 className="font-semibold text-text-primary mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {changelogs.slice(0, 5).map((c) => (
            <div key={c.id} className="flex items-center justify-between py-2 border-b border-border-default last:border-0">
              <div>
                <p className="text-sm font-medium text-text-primary">{c.version}</p>
                <p className="text-xs text-text-secondary">{c.commits.length} commits</p>
              </div>
              <span className="text-xs text-text-tertiary font-tabular">{c.date}</span>
            </div>
          ))}
          {changelogs.length === 0 && (
            <p className="text-sm text-text-secondary py-4 text-center">No activity yet</p>
          )}
        </div>
      </div>
    </div>
  )

  const renderSettings = () => (
    <div className="max-w-xl space-y-6 animate-fade-in">
      <div className="bg-bg-raised border border-border-default rounded-lg p-4 space-y-4">
        <h3 className="font-semibold text-text-primary">Preferences</h3>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {darkMode ? <Moon className="w-4 h-4 text-text-secondary" /> : <Sun className="w-4 h-4 text-text-secondary" />}
            <div>
              <p className="text-sm font-medium text-text-primary">Dark Mode</p>
              <p className="text-xs text-text-secondary">Toggle between light and dark themes</p>
            </div>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={cn(
              'w-11 h-6 rounded-full transition-colors interactive',
              darkMode ? 'bg-accent' : 'bg-bg-hover'
            )}
          >
            <span className={cn(
              'block w-4 h-4 rounded-full bg-white transition-transform interactive',
              darkMode ? 'translate-x-6' : 'translate-x-1'
            )} />
          </button>
        </div>
      </div>

      <div className="bg-bg-raised border border-border-default rounded-lg p-4 space-y-4">
        <h3 className="font-semibold text-text-primary">Profile</h3>
        
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1.5">
            Display Name
          </label>
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-text-tertiary" />
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="e.g., Sarah Chen"
              className="flex-1 h-9 px-3 bg-transparent border border-border-default rounded-md text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none interactive"
            />
          </div>
        </div>
      </div>

      <div className="bg-bg-raised border border-border-default rounded-lg p-4 space-y-4">
        <h3 className="font-semibold text-text-primary">Data</h3>
        <p className="text-sm text-text-secondary">Export all your changelog data as JSON</p>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 h-9 px-4 bg-bg-hover hover:bg-bg-active border border-border-default text-text-primary text-sm font-medium rounded-md interactive"
        >
          <Download className="w-4 h-4" />
          Export Data
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-bg-base">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-[1200px] mx-auto px-4 py-6">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'settings' && renderSettings()}
      </main>

      <GenerateModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onGenerate={handleGenerate}
      />

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}