import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Building2,
  Mail,
  FileText,
  Calendar,
  Users,
  TrendingUp,
  Eye,
  Send,
  Play,
  Pause,
  ChevronRight,
  MapPin,
  Clock,
} from 'lucide-react';

const activeLeads = [
  { name: 'James & Kate Thompson', email: 'james.t@email.com', status: 'hot', budget: '$1.2M - $1.5M', suburbs: 'Claremont, Dalkeith', lastContact: 'Today', source: 'Newsletter' },
  { name: 'David Chen', email: 'dchen@realestate.com', status: 'warm', budget: '$800K - $1M', suburbs: 'Subiaco, Floreat', lastContact: 'Yesterday', source: 'Website' },
  { name: 'Sarah & Mike Riley', email: 'rileyfamily@email.com', status: 'warm', budget: '$1.5M+', suburbs: 'Cottesloe, City Beach', lastContact: '3 days ago', source: 'Referral' },
  { name: 'Emma Watson', email: 'emma.w@gmail.com', status: 'cold', budget: '$600K - $800K', suburbs: 'Nedlands', lastContact: '1 week ago', source: 'Instagram' },
  { name: 'Robert Brown', email: 'rbrown@business.com', status: 'new', budget: '$1M - $1.2M', suburbs: 'Claremont', lastContact: 'Today', source: 'Newsletter' },
];

const newsletterHistory = [
  { name: 'May 22 Market Report', date: 'Today, 1:00 PM', status: 'delivered', subscribers: '1,203' },
  { name: 'May 22 What\'s On', date: 'Today, 2:00 PM', status: 'delivered', subscribers: '1,198' },
  { name: 'May 15 Market Report', date: 'May 15, 1:00 PM', status: 'delivered', subscribers: '1,195' },
  { name: 'May 15 What\'s On', date: 'May 15, 2:00 PM', status: 'delivered', subscribers: '1,190' },
];

const stats = [
  { label: 'Total Leads', value: '12', change: '+3', icon: Users },
  { label: 'Hot Leads', value: '3', change: '+1', icon: TrendingUp },
  { label: 'Subscribers', value: '1,203', change: '+8', icon: Mail },
  { label: 'Views This Week', value: '847', change: '+42', icon: Eye },
];

const statusColors = {
  hot: { bg: 'bg-red-500/20', text: 'text-red-400', label: 'Hot' },
  warm: { bg: 'bg-amber-500/20', text: 'text-amber-400', label: 'Warm' },
  cold: { bg: 'bg-blue-500/20', text: 'text-blue-400', label: 'Cold' },
  new: { bg: 'bg-purple-500/20', text: 'text-purple-400', label: 'New' },
};

export default function HohmPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-400/10">
            <Building2 className="w-5 h-5 text-purple-400" />
          </div>
          <h1 className="text-2xl font-semibold text-[#F1F5F9]">Hohm Property Group</h1>
          <Badge className="bg-purple-400/20 text-purple-400 border-purple-400/30">Real Estate</Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-[#1E2D45] text-[#94A3B8] hover:text-[#F1F5F9]">
            <Mail className="w-4 h-4 mr-2" />
            Compose
          </Button>
          <Button className="bg-purple-500 hover:bg-purple-600 text-white">
            <FileText className="w-4 h-4 mr-2" />
            Generate Newsletter
          </Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label} className="card-glass border border-[#1E2D45] rounded-xl">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#64748B]">{stat.label}</p>
                  <p className="text-2xl font-semibold text-[#F1F5F9] mt-1">{stat.value}</p>
                  <Badge variant="secondary" className="mt-2 bg-emerald-500/20 text-emerald-400 text-xs">
                    {stat.change}
                  </Badge>
                </div>
                <div className="p-3 rounded-lg bg-purple-400/10">
                  <stat.icon className="w-5 h-5 text-purple-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Leads - Takes 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          {/* Lead Pipeline */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-[#F1F5F9] flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Active Leads
                </CardTitle>
                <Badge variant="secondary" className="bg-[#1E2D45] text-[#94A3B8]">
                  5 active
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                {activeLeads.map((lead) => {
                  const status = statusColors[lead.status as keyof typeof statusColors];
                  return (
                    <div
                      key={lead.name}
                      className="flex items-center gap-4 p-4 rounded-xl bg-[#1C2333]/50 hover:bg-[#1C2333] transition-colors cursor-pointer group"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-[#F1F5F9]">{lead.name}</span>
                          <Badge className={`${status.bg} ${status.text} text-xs`}>
                            {status.label}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-[#64748B]">
                          <span>{lead.email}</span>
                          <span className="text-purple-400">{lead.budget}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className="border-[#1E2D45] text-[#64748B] text-xs flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {lead.suburbs}
                          </Badge>
                          <span className="text-xs text-[#64748B]">Last: {lead.lastContact}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#64748B] group-hover:text-[#F1F5F9] transition-colors" />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Newsletter History */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Newsletter History
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                {newsletterHistory.map((newsletter) => (
                  <div
                    key={newsletter.name}
                    className="flex items-center justify-between p-3 rounded-lg bg-[#1C2333]/50 hover:bg-[#1C2333] cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-purple-400/10">
                        <Mail className="w-4 h-4 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-sm text-[#F1F5F9]">{newsletter.name}</p>
                        <p className="text-xs text-[#64748B] flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {newsletter.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-emerald-500/20 text-emerald-400 text-xs">
                        {newsletter.status}
                      </Badge>
                      <span className="text-xs text-[#64748B]">{newsletter.subscribers} subs</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Newsletter Generator */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] text-sm">Quick Generate</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white justify-start">
                <FileText className="w-4 h-4 mr-2" />
                Market Report
              </Button>
              <Button variant="outline" className="w-full border-[#1E2D45] text-[#94A3B8] hover:text-[#F1F5F9] justify-start">
                <Calendar className="w-4 h-4 mr-2" />
                What's On in Perth
              </Button>
              <div className="p-4 rounded-lg bg-[#1C2333]/50">
                <p className="text-xs text-[#64748B] mb-2">Next scheduled</p>
                <div className="flex items-center gap-2 text-sm text-[#94A3B8]">
                  <Clock className="w-4 h-4" />
                  <span>Today at 1:00 PM</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Subscriber Growth */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] text-sm">Subscriber Growth</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="flex items-end justify-between h-32 mb-2">
                {[65, 72, 78, 85, 89, 94, 96, 100].map((h, i) => (
                  <div
                    key={i}
                    className="w-8 rounded-t bg-purple-400/60 hover:bg-purple-400 transition-colors"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#1E2D45]">
                <span className="text-sm text-[#94A3B8]">Total Growth</span>
                <Badge className="bg-emerald-500/20 text-emerald-400">+53 this year</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Target Suburbs */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] text-sm">Target Suburbs</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="flex flex-wrap gap-2">
                {['Claremont', 'Scarborough', 'Perth City', 'Mandurah', 'City Beach', 'Subiaco', 'Cottesloe', 'Dalkeith'].map((suburb) => (
                  <Badge
                    key={suburb}
                    variant="outline"
                    className="border-purple-400/30 text-purple-400 hover:bg-purple-400/10 cursor-pointer"
                  >
                    {suburb}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}