'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Camera,
  ShoppingBag,
  Building2,
  FolderOpen,
  CalendarClock,
  Settings,
  ChevronRight,
  Bot,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/therapy', label: 'Therapy IG', icon: Camera, color: 'text-pink-400' },
  { href: '/palm', label: 'Palm Swimwear', icon: ShoppingBag, color: 'text-orange-400' },
  { href: '/hohm', label: 'Hohm Property', icon: Building2, color: 'text-purple-400' },
  { href: '/vault', label: 'Vault', icon: FolderOpen },
  { href: '/scheduler', label: 'Scheduler', icon: CalendarClock },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-60 border-r border-[#1E2D45] bg-[#111827] flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-[#1E2D45]">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#14B8A6]">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-base font-semibold text-[#F1F5F9]">Funic</h1>
          <p className="text-xs text-[#64748B]">AI Command Center</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-[#3B82F6]/10 text-[#3B82F6] border-l-2 border-[#3B82F6] ml-0'
                  : 'text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#1C2333]',
                item.color
              )}
            >
              <Icon className={cn('w-4 h-4', isActive ? 'text-[#3B82F6]' : '', item.color)} />
              <span className="flex-1">{item.label}</span>
              {isActive && <ChevronRight className="w-3 h-3" />}
            </Link>
          );
        })}
      </nav>

      {/* Business Status */}
      <div className="px-4 py-3 border-t border-[#1E2D45]">
        <p className="text-xs text-[#64748B] mb-2">Business Status</p>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse-glow" />
          <span className="text-xs text-[#94A3B8]">All systems operational</span>
        </div>
      </div>

      {/* Vault Sync */}
      <div className="px-4 py-3 border-t border-[#1E2D45]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#64748B]">Vault</p>
            <p className="text-xs text-[#94A3B8]">Synced 2m ago</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-[#14B8A6]" />
        </div>
      </div>
    </aside>
  );
}