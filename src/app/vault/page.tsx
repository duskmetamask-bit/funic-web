'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  FolderOpen,
  File,
  FileText,
  Image,
  Mail,
  ChevronRight,
  ChevronDown,
  RefreshCw,
  Upload,
  Clock,
  GitBranch,
} from 'lucide-react';
import { useState } from 'react';

const vaultFolders = [
  {
    name: 'sessions',
    icon: Clock,
    count: 47,
    lastModified: '2 minutes ago',
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10',
  },
  {
    name: 'notes',
    icon: FileText,
    count: 23,
    lastModified: '1 hour ago',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-400/10',
  },
  {
    name: 'hohm',
    icon: Mail,
    count: 156,
    lastModified: 'Today, 2:00 PM',
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
    children: [
      { name: 'newsletter', count: 89 },
      { name: 'leads', count: 34 },
      { name: 'reports', count: 33 },
    ],
  },
  {
    name: 'therapy',
    icon: Image,
    count: 67,
    lastModified: 'Yesterday',
    color: 'text-pink-400',
    bgColor: 'bg-pink-400/10',
    children: [
      { name: 'content', count: 45 },
      { name: 'captions', count: 12 },
      { name: 'hashtags', count: 10 },
    ],
  },
  {
    name: 'palm',
    icon: File,
    count: 34,
    lastModified: '3 days ago',
    color: 'text-orange-400',
    bgColor: 'bg-orange-400/10',
    children: [
      { name: 'inquiries', count: 28 },
      { name: 'templates', count: 6 },
    ],
  },
  {
    name: 'learnings',
    icon: FileText,
    count: 8,
    lastModified: '1 week ago',
    color: 'text-amber-400',
    bgColor: 'bg-amber-400/10',
  },
];

const recentFiles = [
  { name: '2026-05-22-market-report.html', path: 'funic/hohm/newsletter', time: 'Today, 1:00 PM', size: '24 KB' },
  { name: '2026-05-22-whats-on.html', path: 'funic/hohm/newsletter', time: 'Today, 2:00 PM', size: '18 KB' },
  { name: 'therapy-content-calendar.md', path: 'funic/therapy', time: 'Yesterday', size: '4 KB' },
  { name: 'palm-inquiry-response.md', path: 'funic/palm', time: '3 days ago', size: '2 KB' },
];

export default function VaultPage() {
  const [expandedFolders, setExpandedFolders] = useState<string[]>(['hohm']);

  const toggleFolder = (folder: string) => {
    setExpandedFolders((prev) =>
      prev.includes(folder)
        ? prev.filter((f) => f !== folder)
        : [...prev, folder]
    );
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-blue-400/10">
              <FolderOpen className="w-5 h-5 text-blue-400" />
            </div>
            <h1 className="text-2xl font-semibold text-[#F1F5F9]">Vault</h1>
          </div>
          <p className="text-[#94A3B8]">Browse and manage files in the Funic workspace.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-[#1E2D45] text-[#94A3B8] hover:text-[#F1F5F9]">
            <RefreshCw className="w-4 h-4 mr-2" />
            Sync Now
          </Button>
          <Button className="bg-blue-500 hover:bg-blue-600 text-white">
            <Upload className="w-4 h-4 mr-2" />
            Upload
          </Button>
        </div>
      </div>

      {/* Sync Status Bar */}
      <Card className="card-glass border border-[#1E2D45] rounded-xl mb-6">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-glow" />
            <div>
              <p className="text-sm text-[#F1F5F9]">Connected to GitHub</p>
              <p className="text-xs text-[#64748B]">duskmetamask-bit/emvy-vault</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#64748B]">
            <span className="flex items-center gap-1">
              <GitBranch className="w-3 h-3" />
              main
            </span>
            <span>Last sync: 2 minutes ago</span>
            <Badge className="bg-emerald-500/20 text-emerald-400">Up to date</Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Folder Tree - Takes 2 columns */}
        <div className="lg:col-span-2">
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9]">Folder Structure</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-1">
                {vaultFolders.map((folder) => (
                  <div key={folder.name}>
                    <div
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#1C2333]/50 cursor-pointer transition-colors group"
                      onClick={() => toggleFolder(folder.name)}
                    >
                      <button className="w-4 h-4 flex items-center justify-center">
                        {expandedFolders.includes(folder.name) ? (
                          <ChevronDown className="w-4 h-4 text-[#64748B]" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-[#64748B]" />
                        )}
                      </button>
                      <div className={`p-2 rounded-lg ${folder.bgColor}`}>
                        <folder.icon className={`w-4 h-4 ${folder.color}`} />
                      </div>
                      <div className="flex-1">
                        <span className="text-sm text-[#F1F5F9] font-medium">{folder.name}</span>
                        <span className="text-xs text-[#64748B] ml-2">{folder.count} files</span>
                      </div>
                      <span className="text-xs text-[#64748B]">{folder.lastModified}</span>
                    </div>
                    {expandedFolders.includes(folder.name) && folder.children && (
                      <div className="ml-8 pl-4 border-l border-[#1E2D45] space-y-1">
                        {folder.children.map((child) => (
                          <div
                            key={child.name}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#1C2333]/50 cursor-pointer transition-colors"
                          >
                            <FolderOpen className="w-4 h-4 text-[#64748B]" />
                            <span className="text-sm text-[#94A3B8]">{child.name}</span>
                            <span className="text-xs text-[#64748B]">{child.count}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Stats */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] text-sm">Vault Statistics</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#94A3B8]">Total Files</span>
                <span className="text-lg font-semibold text-[#F1F5F9]">335</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#94A3B8]">Total Size</span>
                <span className="text-lg font-semibold text-[#F1F5F9]">2.4 MB</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#94A3B8]">Folders</span>
                <span className="text-lg font-semibold text-[#F1F5F9]">6</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#94A3B8]">Sessions</span>
                <span className="text-lg font-semibold text-[#F1F5F9]">47</span>
              </div>
            </CardContent>
          </Card>

          {/* Recent Files */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] text-sm">Recent Files</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                {recentFiles.map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1C2333]/50 cursor-pointer transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-[#1E2D45]">
                      <FileText className="w-4 h-4 text-[#64748B]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#F1F5F9] truncate">{file.name}</p>
                      <p className="text-xs text-[#64748B]">{file.path}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[#64748B]">{file.time}</p>
                      <p className="text-xs text-[#64748B]">{file.size}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upload Zone */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl border-dashed">
            <CardContent className="p-8 flex flex-col items-center justify-center">
              <Upload className="w-8 h-8 text-[#64748B] mb-3" />
              <p className="text-sm text-[#94A3B8] mb-2">Upload to Vault</p>
              <p className="text-xs text-[#64748B] text-center">Drag & drop or click to browse</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}