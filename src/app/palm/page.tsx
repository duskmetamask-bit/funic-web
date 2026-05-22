import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ShoppingBag,
  MessageSquare,
  Clock,
  CheckCircle,
  ChevronRight,
  Ruler,
  HelpCircle,
  Package,
  TrendingUp,
} from 'lucide-react';

const inquiries = [
  {
    id: 1,
    customer: "Sarah M.",
    initials: "SM",
    question: "Hi! Im between sizes - 34B or 36A? My bust is 84cm and underbust 74cm.",
    status: "new",
    time: "8 min ago",
    product: "Azure High-Waist Bikini",
  },
  {
    id: 2,
    customer: "Jess K.",
    initials: "JK",
    question: "Do you ship to regional WA? And how long does it take?",
    status: "in_progress",
    time: "25 min ago",
    product: "Coral Crush One-Piece",
  },
  {
    id: 3,
    customer: "Mia L.",
    initials: "ML",
    question: "What is your return policy if it does not fit?",
    status: "resolved",
    time: "2 hours ago",
    product: "Sage Seamless Bandeau",
  },
  {
    id: 4,
    customer: "Emma R.",
    initials: "ER",
    question: "Is the navy color true to the website photos?",
    status: "resolved",
    time: "4 hours ago",
    product: "Midnight Cove One-Piece",
  },
  {
    id: 5,
    customer: "Olivia T.",
    initials: "OT",
    question: "Do you have this in a size 10? The site says Low Stock.",
    status: "new",
    time: "1 hour ago",
    product: "Sunset Strip Bikini",
  },
  {
    id: 6,
    customer: "Sophie B.",
    initials: "SB",
    question: "Can I exchange my order before it ships? I ordered wrong size.",
    status: "in_progress",
    time: "45 min ago",
    product: "Olive Classic Bikini Set",
  },
];

const templates = [
  { name: "Size Guide Response", desc: "Ask for measurements", icon: Ruler },
  { name: "Shipping Info", desc: "WA shipping times", icon: Package },
  { name: "Return Policy", desc: "14-day returns", icon: CheckCircle },
  { name: "Low Stock Alert", desc: "Limited availability", icon: HelpCircle },
];

const stats = [
  { label: "Open Inquiries", value: "7", change: "-3", icon: MessageSquare },
  { label: "Avg Response Time", value: "18m", change: "-4m", icon: Clock },
  { label: "Resolution Rate", value: "94%", change: "+2%", icon: CheckCircle },
  { label: "Customers Helped", value: "142", change: "+12", icon: TrendingUp },
];

const statusColors = {
  new: { bg: "bg-amber-500/20", text: "text-amber-400", label: "New" },
  in_progress: { bg: "bg-blue-500/20", text: "text-blue-400", label: "In Progress" },
  resolved: { bg: "bg-emerald-500/20", text: "text-emerald-400", label: "Resolved" },
};

export default function PalmPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-orange-400/10">
            <ShoppingBag className="w-5 h-5 text-orange-400" />
          </div>
          <h1 className="text-2xl font-semibold text-[#F1F5F9]">Palm Swimwear</h1>
          <Badge className="bg-orange-400/20 text-orange-400 border-orange-400/30">Customer Service</Badge>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white">
          <MessageSquare className="w-4 h-4 mr-2" />
          Reply to All
        </Button>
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
                <div className="p-3 rounded-lg bg-orange-400/10">
                  <stat.icon className="w-5 h-5 text-orange-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inquiry Queue - Takes 2 columns */}
        <div className="lg:col-span-2">
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-[#F1F5F9] flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Inquiry Queue
                </CardTitle>
                <Badge variant="secondary" className="bg-[#1E2D45] text-[#94A3B8]">
                  {inquiries.filter((i) => i.status !== "resolved").length} active
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {inquiries.map((inquiry) => {
                  const status = statusColors[inquiry.status as keyof typeof statusColors];
                  return (
                    <div
                      key={inquiry.id}
                      className="flex gap-4 p-4 rounded-xl bg-[#1C2333]/50 hover:bg-[#1C2333] transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 text-white font-semibold text-sm flex-shrink-0">
                        {inquiry.initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-[#F1F5F9]">{inquiry.customer}</span>
                          <Badge className={`${status.bg} ${status.text} text-xs`}>
                            {status.label}
                          </Badge>
                          <span className="text-xs text-[#64748B]">{inquiry.time}</span>
                        </div>
                        <p className="text-sm text-[#94A3B8] line-clamp-2">{inquiry.question}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className="border-[#1E2D45] text-[#64748B] text-xs">
                            {inquiry.product}
                          </Badge>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#64748B] group-hover:text-[#F1F5F9] transition-colors" />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Quick Reply Templates */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] text-sm">Quick Reply Templates</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-2">
                {templates.map((template) => (
                  <div
                    key={template.name}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1C2333]/50 cursor-pointer transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-orange-400/10">
                      <template.icon className="w-4 h-4 text-orange-400" />
                    </div>
                    <div>
                      <p className="text-sm text-[#F1F5F9]">{template.name}</p>
                      <p className="text-xs text-[#64748B]">{template.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Size Calculator */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] text-sm flex items-center gap-2">
                <Ruler className="w-4 h-4" />
                Size Calculator
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-[#64748B] block mb-1">Bust (cm)</label>
                  <input
                    type="number"
                    placeholder="e.g. 84"
                    className="w-full px-3 py-2 rounded-lg bg-[#1C2333] border border-[#1E2D45] text-[#F1F5F9] text-sm placeholder:text-[#64748B] focus:outline-none focus:border-orange-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-[#64748B] block mb-1">Underbust (cm)</label>
                  <input
                    type="number"
                    placeholder="e.g. 74"
                    className="w-full px-3 py-2 rounded-lg bg-[#1C2333] border border-[#1E2D45] text-[#F1F5F9] text-sm placeholder:text-[#64748B] focus:outline-none focus:border-orange-400"
                  />
                </div>
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  Calculate Size
                </Button>
                <div className="p-3 rounded-lg bg-orange-400/10 text-center">
                  <p className="text-sm text-[#64748B]">Recommended Size</p>
                  <p className="text-xl font-semibold text-orange-400 mt-1">34B</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Product Lookup */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] text-sm">Product Lookup</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-3 py-2 rounded-lg bg-[#1C2333] border border-[#1E2D45] text-[#F1F5F9] text-sm placeholder:text-[#64748B] focus:outline-none focus:border-orange-400"
              />
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between p-2 rounded bg-[#1C2333]/50">
                  <span className="text-sm text-[#94A3B8]">Azure High-Waist Bikini</span>
                  <Badge className="bg-emerald-500/20 text-emerald-400 text-xs">In Stock</Badge>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-[#1C2333]/50">
                  <span className="text-sm text-[#94A3B8]">Coral Crush One-Piece</span>
                  <Badge className="bg-amber-500/20 text-amber-400 text-xs">Low Stock</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}