"use client";

import { Search, Plus, ChevronDown } from "lucide-react";

interface TopBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: "date" | "version";
  setSortBy: (sort: "date" | "version") => void;
  onGenerate: () => void;
  userName: string;
}

export function TopBar({ searchQuery, setSearchQuery, sortBy, setSortBy, onGenerate, userName }: TopBarProps) {
  return (
    <header className="h-12 bg-bg-base border-b border-border-default flex items-center justify-between px-4 sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1 max-w-2xl">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" size={16} />
          <input
            type="text"
            placeholder="Search releases..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-8 pl-9 pr-4 bg-bg-raised border border-border-default rounded-md text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none interactive"
          />
        </div>
        
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "date" | "version")}
            className="h-8 pl-3 pr-8 bg-bg-raised border border-border-default rounded-md text-sm text-text-primary focus:border-accent focus:outline-none interactive appearance-none cursor-pointer"
          >
            <option value="date">Sort by Date</option>
            <option value="version">Sort by Version</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" size={14} />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button
          onClick={onGenerate}
          className="flex items-center gap-2 bg-accent text-bg-base px-4 h-8 rounded-md text-sm font-medium hover:bg-accent-hover interactive focus-ring transition-colors"
        >
          <Plus size={16} />
          <span>New Changelog</span>
        </button>
        
        <div className="w-8 h-8 bg-bg-raised border border-border-default rounded-full flex items-center justify-center text-text-secondary text-sm font-medium">
          {userName.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}