import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  CalendarClock,
  Play,
  Pause,
  RotateCcw,
  Clock,
  CheckCircle,
  AlertCircle,
  Mail,
  FileText,
  Zap,
  ChevronRight,
} from 'lucide-react';

const jobs = [
  {
    id: 'b993f97e0306',
    name: 'Hohm Market Report',
    description: 'Daily market report newsletter for Hohm Property Group',
    schedule: '1:00 PM daily',
    scheduleCron: '0 13 * * *',
    nextRun: 'Today at 1:00 PM',
    lastRun: 'May 22, 1:00 PM',
    lastStatus: 'ok',
    icon: Mail,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
    runCount: 156,
  },
  {
    id: '9fd39abc3e6e',
    name: "What's On in Perth",
    description: 'Daily events and lifestyle newsletter for Perth',
    schedule: '2:00 PM daily',
    scheduleCron: '0 14 * * *',
    nextRun: 'Today at 2:00 PM',
    lastRun: 'May 22, 2:00 PM',
    lastStatus: 'ok',
    icon: CalendarClock,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
    runCount: 156,
  },
];

const runHistory = [
  { job: 'Hohm Market Report', time: 'May 22, 1:00 PM', duration: '45s', status: 'ok' },
  { job: "What's On in Perth", time: 'May 22, 2:00 PM', duration: '38s', status: 'ok' },
  { job: 'Hohm Market Report', time: 'May 21, 1:00 PM', duration: '51s', status: 'ok' },
  { job: "What's On in Perth", time: 'May 21, 2:00 PM', duration: '42s', status: 'ok' },
  { job: 'Hohm Market Report', time: 'May 20, 1:00 PM', duration: '44s', status: 'ok' },
  { job: "What's On in Perth", time: 'May 20, 2:00 PM', duration: '39s', status: 'ok' },
  { job: 'Hohm Market Report', time: 'May 19, 1:00 PM', duration: '1m 12s', status: 'error' },
  { job: "What's On in Perth", time: 'May 19, 2:00 PM', duration: '41s', status: 'ok' },
];

const statusConfig = {
  ok: { color: 'text-emerald-400', bg: 'bg-emerald-500/20', icon: CheckCircle, label: 'Success' },
  error: { color: 'text-red-400', bg: 'bg-red-500/20', icon: AlertCircle, label: 'Failed' },
  running: { color: 'text-blue-400', bg: 'bg-blue-500/20', icon: Zap, label: 'Running' },
  paused: { color: 'text-amber-400', bg: 'bg-amber-500/20', icon: Pause, label: 'Paused' },
};

export default function SchedulerPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-amber-400/10">
              <CalendarClock className="w-5 h-5 text-amber-400" />
            </div>
            <h1 className="text-2xl font-semibold text-[#F1F5F9]">Scheduler</h1>
          </div>
          <p className="text-[#94A3B8]">Manage automated tasks and cron jobs.</p>
        </div>
        <Button className="bg-amber-500 hover:bg-amber-600 text-white">
          <Zap className="w-4 h-4 mr-2" />
          Create Job
        </Button>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {jobs.map((job) => {
          const status = statusConfig[job.lastStatus as keyof typeof statusConfig];
          return (
            <Card key={job.id} className="card-glass border border-[#1E2D45] rounded-xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-lg ${job.bgColor}`}>
                      <job.icon className={`w-5 h-5 ${job.color}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#F1F5F9]">{job.name}</h3>
                      <p className="text-sm text-[#64748B] mt-0.5">{job.description}</p>
                    </div>
                  </div>
                  <Badge className={`${status.bg} ${status.color} text-xs`}>
                    {status.label}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-[#1C2333]/50">
                    <p className="text-xs text-[#64748B] mb-1">Schedule</p>
                    <p className="text-sm text-[#F1F5F9]">{job.schedule}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#1C2333]/50">
                    <p className="text-xs text-[#64748B] mb-1">Next Run</p>
                    <p className="text-sm text-[#F1F5F9]">{job.nextRun}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#1C2333]/50">
                    <p className="text-xs text-[#64748B] mb-1">Last Run</p>
                    <p className="text-sm text-[#F1F5F9]">{job.lastRun}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#1C2333]/50">
                    <p className="text-xs text-[#64748B] mb-1">Total Runs</p>
                    <p className="text-sm text-[#F1F5F9]">{job.runCount}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 border-[#1E2D45] text-[#94A3B8] hover:text-[#F1F5F9]">
                    <Pause className="w-4 h-4 mr-1" />
                    Pause
                  </Button>
                  <Button size="sm" className="flex-1 bg-purple-500 hover:bg-purple-600 text-white">
                    <Play className="w-4 h-4 mr-1" />
                    Run Now
                  </Button>
                  <Button variant="ghost" size="icon" className="text-[#64748B] hover:text-[#F1F5F9]">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Run History */}
      <Card className="card-glass border border-[#1E2D45] rounded-xl">
        <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
          <CardTitle className="text-[#F1F5F9] flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Run History
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-2">
            {runHistory.map((run, i) => {
              const status = statusConfig[run.status as keyof typeof statusConfig];
              return (
                <div
                  key={i}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-[#1C2333]/50 transition-colors"
                >
                  <div className={`p-2 rounded-lg ${status.bg}`}>
                    <status.icon className={`w-4 h-4 ${status.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-[#F1F5F9]">{run.job}</p>
                    <p className="text-xs text-[#64748B]">{run.time}</p>
                  </div>
                  <div className="text-right">
                    <Badge className={`${status.bg} ${status.color} text-xs`}>
                      {status.label}
                    </Badge>
                    <p className="text-xs text-[#64748B] mt-1">{run.duration}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}