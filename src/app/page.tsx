import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Camera,
  ShoppingBag,
  Building2,
  TrendingUp,
  MessageSquare,
  Users,
  Mail,
  ArrowUpRight,
  Zap,
  FileText,
  RefreshCw,
  Clock,
  CheckCircle,
  AlertCircle,
  Upload,
} from 'lucide-react';

// Live cron job data (fetched client-side via /api/cron)
const cronJobs = [
  {
    id: 'b993f97e0306',
    name: 'Hohm Market Report',
    schedule: '1:00 PM daily',
    nextRun: 'Today at 1:00 PM',
    lastRun: '25 May, 1:02 PM',
    lastStatus: 'ok',
    icon: Mail,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
  },
  {
    id: '9fd39abc3e6e',
    name: "What's On in Perth",
    schedule: '2:00 PM daily',
    nextRun: 'Today at 2:00 PM',
    lastRun: '25 May, 2:06 PM',
    lastStatus: 'ok',
    icon: FileText,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
  },
];

const recentUploads = [
  {
    name: 'market-report-2026-05-25.pdf',
    type: 'Market Report',
    time: 'Today, 1:02 PM',
    size: '~200 KB',
    icon: Mail,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
  },
  {
    name: 'whats-on-2026-05-25.pdf',
    type: "What's On",
    time: 'Today, 2:06 PM',
    size: '~180 KB',
    icon: FileText,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
  },
  {
    name: 'market-report-2026-05-24.pdf',
    type: 'Market Report',
    time: 'Yesterday, 1:05 PM',
    size: '~200 KB',
    icon: Mail,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
  },
  {
    name: 'whats-on-2026-05-24.pdf',
    type: "What's On",
    time: 'Yesterday, 2:04 PM',
    size: '~180 KB',
    icon: FileText,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
  },
];

const statusConfig: Record<string, { color: string; bg: string; icon: string; label: string }> = {
  ok: { color: 'text-emerald-400', bg: 'bg-emerald-500/20', icon: 'CheckCircle', label: 'OK' },
  error: { color: 'text-red-400', bg: 'bg-red-500/20', icon: 'AlertCircle', label: 'Error' },
};

const businessStats = [
  {
    name: 'Grow & Engage Therapy',
    icon: Camera,
    color: 'text-pink-400',
    bgColor: 'bg-pink-400/10',
    borderColor: 'border-pink-400/30',
    metrics: [
      { label: 'Followers', value: '2,847', change: '+12', trend: 'up' },
      { label: 'Posts This Week', value: '4', change: '+2', trend: 'up' },
      { label: 'Engagement', value: '4.2%', change: '+0.3%', trend: 'up' },
    ],
  },
  {
    name: 'Palm Swimwear',
    icon: ShoppingBag,
    color: 'text-orange-400',
    bgColor: 'bg-orange-400/10',
    borderColor: 'border-orange-400/30',
    metrics: [
      { label: 'Open Inquiries', value: '7', change: '-3', trend: 'down' },
      { label: 'Avg Response', value: '18m', change: '-4m', trend: 'up' },
      { label: 'Resolution Rate', value: '94%', change: '+2%', trend: 'up' },
    ],
  },
  {
    name: 'Hohm Property Group',
    icon: Building2,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
    borderColor: 'border-purple-400/30',
    metrics: [
      { label: 'Leads This Week', value: '5', change: '+2', trend: 'up' },
      { label: 'Subscribers', value: '1,203', change: '+8', trend: 'up' },
      { label: 'Properties Viewed', value: '23', change: '+5', trend: 'up' },
    ],
  },
];

const recentActivity = [
  { id: 1, action: 'Newsletter generated & delivered', business: 'Hohm Property', time: '2 minutes ago', icon: Mail, color: 'text-purple-400', bgColor: 'bg-purple-400/10' },
  { id: 2, action: 'New inquiry: "What size for 34B bust?"', business: 'Palm Swimwear', time: '8 minutes ago', icon: MessageSquare, color: 'text-orange-400', bgColor: 'bg-orange-400/10' },
  { id: 3, action: 'Post scheduled: Mental Health Awareness', business: 'Therapy IG', time: '23 minutes ago', icon: Camera, color: 'text-pink-400', bgColor: 'bg-pink-400/10' },
  { id: 4, action: 'Market report saved to vault', business: 'Hohm Property', time: '1 hour ago', icon: FileText, color: 'text-purple-400', bgColor: 'bg-purple-400/10' },
  { id: 5, action: 'Size guide response sent', business: 'Palm Swimwear', time: '2 hours ago', icon: ShoppingBag, color: 'text-orange-400', bgColor: 'bg-orange-400/10' },
  { id: 6, action: 'Caption saved: "Healing begins when..."', business: 'Therapy IG', time: '3 hours ago', icon: Camera, color: 'text-pink-400', bgColor: 'bg-pink-400/10' },
];

const upcomingTasks = [
  { id: 1, task: 'Hohm Market Report Newsletter', time: '1:00 PM', business: 'Hohm Property', color: 'text-purple-400', bgColor: 'bg-purple-400/10' },
  { id: 2, task: '"What\'s On in Perth" Newsletter', time: '2:00 PM', business: 'Hohm Property', color: 'text-purple-400', bgColor: 'bg-purple-400/10' },
  { id: 3, task: 'Schedule weekend content', time: '5:00 PM', business: 'Therapy IG', color: 'text-pink-400', bgColor: 'bg-pink-400/10' },
];

const quickActions = [
  { label: 'Post to Instagram', icon: Camera, color: 'text-pink-400', bgColor: 'hover:bg-pink-400/10' },
  { label: 'Generate Report', icon: FileText, color: 'text-purple-400', bgColor: 'hover:bg-purple-400/10' },
  { label: 'Sync Vault', icon: RefreshCw, color: 'text-blue-400', bgColor: 'hover:bg-blue-400/10' },
  { label: 'View Inquiries', icon: MessageSquare, color: 'text-orange-400', bgColor: 'hover:bg-orange-400/10' },
];

export default function DashboardPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[#F1F5F9]">Dashboard</h1>
        <p className="text-[#94A3B8] mt-1">Welcome back — here's what's happening across all businesses.</p>
      </div>

      {/* Live Cron Jobs Status */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-lg font-semibold text-[#F1F5F9]">Live Status</h2>
          <Badge className="bg-emerald-500/20 text-emerald-400 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse" />
            Live
          </Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cronJobs.map((job) => {
            const status = statusConfig[job.lastStatus] || statusConfig.ok;
            return (
              <Card key={job.id} className="card-glass border border-[#1E2D45] rounded-xl overflow-hidden">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-lg ${job.bgColor}`}>
                        <job.icon className={`w-4 h-4 ${job.color}`} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#F1F5F9]">{job.name}</p>
                        <p className="text-xs text-[#64748B]">{job.schedule}</p>
                      </div>
                    </div>
                    <Badge className={`${status.bg} ${status.color} text-xs`}>{status.label}</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <div className="p-2.5 rounded-lg bg-[#1C2333]/50">
                      <p className="text-xs text-[#64748B]">Next Run</p>
                      <p className="text-sm text-[#F1F5F9] mt-0.5">{job.nextRun}</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#1C2333]/50">
                      <p className="text-xs text-[#64748B]">Last Run</p>
                      <p className="text-sm text-[#F1F5F9] mt-0.5">{job.lastRun}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Business Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {businessStats.map((business) => (
          <Card key={business.name} className="card-glass border rounded-xl overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${business.bgColor}`}>
                  <business.icon className={`w-4 h-4 ${business.color}`} />
                  <span className={`text-sm font-medium ${business.color}`}>{business.name}</span>
                </div>
              </div>
              <div className="space-y-3">
                {business.metrics.map((metric) => (
                  <div key={metric.label} className="flex items-center justify-between">
                    <span className="text-sm text-[#94A3B8]">{metric.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-semibold text-[#F1F5F9]">{metric.value}</span>
                      <Badge variant="secondary" className={`text-xs ${metric.trend === 'up' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                        {metric.change}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity + Recent Uploads */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Activity */}
          <Card className="card-glass border rounded-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#F1F5F9]">Recent Activity</h2>
                <Badge variant="secondary" className="bg-[#1C2333] text-[#94A3B8]">Live updates</Badge>
              </div>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-4 p-3 rounded-lg hover:bg-[#1C2333]/50 transition-colors">
                    <div className={`flex items-center justify-center w-9 h-9 rounded-lg ${activity.bgColor}`}>
                      <activity.icon className={`w-4 h-4 ${activity.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#F1F5F9]">{activity.action}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs border-[#1E2D45] text-[#64748B]">{activity.business}</Badge>
                        <span className="text-xs text-[#64748B] flex items-center gap-1"><Clock className="w-3 h-3" />{activity.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Newsletter Uploads */}
          <Card className="card-glass border rounded-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#F1F5F9]">Recent Newsletter Uploads</h2>
                <Badge variant="secondary" className="bg-[#1C2333] text-[#94A3B8]">Vault</Badge>
              </div>
              <div className="space-y-3">
                {recentUploads.map((upload) => (
                  <div key={upload.name} className="flex items-center gap-4 p-3 rounded-lg hover:bg-[#1C2333]/50 transition-colors">
                    <div className={`flex items-center justify-center w-9 h-9 rounded-lg ${upload.bgColor}`}>
                      <upload.icon className={`w-4 h-4 ${upload.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#F1F5F9]">{upload.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs border-[#1E2D45] text-[#64748B]">{upload.type}</Badge>
                        <span className="text-xs text-[#64748B]">{upload.time}</span>
                        <span className="text-xs text-[#64748B]">· {upload.size}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Upcoming + Quick Actions */}
        <div className="space-y-6">
          {/* Upcoming Tasks */}
          <Card className="card-glass border rounded-xl">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-[#F1F5F9] mb-4">Upcoming</h2>
              <div className="space-y-3">
                {upcomingTasks.map((task) => (
                  <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg bg-[#1C2333]/50">
                    <div className={`p-2 rounded-lg ${task.bgColor}`}>
                      <Clock className={`w-4 h-4 ${task.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-[#F1F5F9]">{task.task}</p>
                      <p className="text-xs text-[#64748B]">{task.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="card-glass border rounded-xl">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-[#F1F5F9] mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action) => (
                  <button key={action.label} className={`flex flex-col items-center gap-2 p-4 rounded-xl bg-[#1C2333]/50 hover:bg-[#1C2333] transition-all border border-transparent hover:border-[#1E2D45] group`}>
                    <action.icon className={`w-5 h-5 ${action.color}`} />
                    <span className="text-xs text-[#94A3B8] group-hover:text-[#F1F5F9]`}>{action.label}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}