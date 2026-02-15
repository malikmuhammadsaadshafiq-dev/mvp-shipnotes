"use client";

import { Home, LayoutDashboard, Settings, Menu, X } from "lucide-react";

interface SidebarProps {
  activeTab: "home" | "dashboard" | "settings";
  setActiveTab: (tab: "home" | "dashboard" | "settings") => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export function Sidebar({ activeTab, setActiveTab, collapsed, setCollapsed }: SidebarProps) {
  const navItems = [
    { id: "home" as const, label: "Home", icon: Home },
    { id: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
    { id: "settings" as const, label: "Settings", icon: Settings },
  ];

  return (
    <aside className={`${collapsed ? 'w-12' : 'w-60'} bg-bg-raised border-r border-border-default flex flex-col transition-all duration-150 ease-out`}>
      <div className="h-12 flex items-center justify-between px-3 border-b border-border-default">
        {!collapsed && (
          <span className="font-serif text-lg font-bold text-text-primary tracking-tight">ShipNotes</span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 hover:bg-bg-hover rounded-md interactive focus-ring text-text-secondary"
        >
          {collapsed ? <Menu size={18} /> : <X size={18} />}
        </button>
      </div>
      
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium interactive focus-ring ${
                isActive 
                  ? 'bg-accent/10 text-accent' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
              }`}
            >
              <Icon size={18} />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}