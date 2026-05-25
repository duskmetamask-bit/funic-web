import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Camera,
  Calendar,
  Image,
  FileText,
  Clock,
  TrendingUp,
  Heart,
  MessageSquare,
  Share2,
  Upload,
  Plus,
  ChevronRight,
  Zap,
  Sun,
  CheckCircle,
  Instagram,
} from 'lucide-react';

// Today's scheduled post — this is the daily post Funic creates
const todaysPost = {
  day: 'Monday',
  date: '25 May 2026',
  pillar: 'Therapeutic Theme',
  pillarColor: 'bg-purple-400',
  topic: 'Mental Health Awareness — "It's Okay to Not Be Okay"',
  postType: 'Carousel',
  caption: `It's okay to not be okay.

Mental health is just as important as physical health — yet we often push through struggles alone, thinking we should "just cope."

Some signs you might benefit from therapy:
→ Persistent feelings of sadness or emptiness
→ Difficulty managing everyday stress
→ Withdrawing from people and activities you once enjoyed
→ Changes in sleep, appetite or energy levels
→ Overwhelming emotions that feel hard to control

Therapy isn't about being "broken." It's about building awareness, developing coping tools, and investing in your wellbeing.

If any of this resonates — we're here. 💙

#mentalhealthawareness #therapy #perththerapy #selfcare #wellbeing #growth #psychology`,
  scheduledTime: '9:00 AM',
  status: 'Scheduled',
  hashtags: 8,
  image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=600',
};

// This week's content calendar
const contentCalendar = [
  { day: "Mon", posts: [{ time: "9:00 AM", caption: "Mental Health Awareness — 'It's OK...'", color: "bg-purple-400" }] },
  { day: "Tue", posts: [] },
  { day: "Wed", posts: [{ time: "9:00 AM", caption: "5 signs you might benefit from...", color: "bg-teal-400" }] },
  { day: "Thu", posts: [{ time: "12:00 PM", caption: "Client testimonial: Finding...", color: "bg-pink-400" }] },
  { day: "Fri", posts: [{ time: "9:00 AM", caption: "TGIF! Here are 3 ways to...", color: "bg-orange-400" }] },
  { day: "Sat", posts: [] },
  { day: "Sun", posts: [] },
];

const scheduledPosts = [
  {
    id: 1,
    caption: "Mental Health Awareness Week: Its okay to not be okay. Asking for help is a sign of strength, not weakness. #mentalhealthawareness #therapy #selfcare",
    media: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400",
    scheduledTime: "Tomorrow, 9:00 AM",
    hashtags: 7,
    status: "Scheduled",
  },
  {
    id: 2,
    caption: "5 subtle signs you might benefit from speaking to a therapist. Link in bio to book a free consultation.",
    media: "https://images.unsplash.com/photo-1559757175-0eb32bf4a5d5?w=400",
    scheduledTime: "Wed, 9:00 AM",
    hashtags: 5,
    status: "Scheduled",
  },
];

const captionTemplates = [
  { name: "Awareness Post", useCount: 12, lastUsed: "2 days ago" },
  { name: "Testimonial", useCount: 8, lastUsed: "1 week ago" },
  { name: "Educational", useCount: 15, lastUsed: "Yesterday" },
  { name: "Engagement", useCount: 20, lastUsed: "3 days ago" },
  { name: "CTA Post", useCount: 6, lastUsed: "2 weeks ago" },
];

const hashtagGroups = [
  { name: "Therapy & Mental Health", count: 30 },
  { name: "Perth Local", count: 15 },
  { name: "Personal Growth", count: 20 },
  { name: "Small Business", count: 12 },
];

const stats = [
  { label: "Followers", value: "2,847", change: "+12", icon: TrendingUp },
  { label: "Posts This Month", value: "18", change: "+4", icon: Image },
  { label: "Engagement Rate", value: "4.2%", change: "+0.3%", icon: Heart },
  { label: "DMs This Week", value: "23", change: "+5", icon: MessageSquare },
];

export default function TherapyPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-pink-400/10">
              <Camera className="w-5 h-5 text-pink-400" />
            </div>
            <h1 className="text-2xl font-semibold text-[#F1F5F9]">Grow & Engage Therapy</h1>
            <Badge className="bg-pink-400/20 text-pink-400 border-pink-400/30">Instagram</Badge>
          </div>
          <p className="text-[#94A3B8]">Manage content calendar, captions, and Instagram operations.</p>
        </div>
        <Button className="bg-pink-500 hover:bg-pink-600 text-white">
          <Plus className="w-4 h-4 mr-2" />
          New Post
        </Button>
      </div>

      {/* Today's Post — The Daily Post */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Sun className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-semibold text-[#F1F5F9]">Today's Daily Post</h2>
          <Badge className="bg-amber-500/20 text-amber-400 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-1.5" />
            {todaysPost.status}
          </Badge>
        </div>
        <Card className="card-glass border border-[#1E2D45] rounded-xl overflow-hidden">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Post preview */}
              <div>
                <div className="relative rounded-xl overflow-hidden bg-[#1C2333]">
                  <img
                    src={todaysPost.image}
                    alt="Post preview"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge className={`${todaysPost.pillarColor} text-white text-xs`}>
                      {todaysPost.postType}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-xs text-white/80">{todaysPost.pillar}</p>
                    <p className="text-sm text-white font-medium">{todaysPost.topic}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#64748B]">
                    <Instagram className="w-4 h-4" />
                    <span className="text-sm">@{todaysPost.day}</span>
                    <span className="text-[#64748B]">·</span>
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{todaysPost.scheduledTime}</span>
                  </div>
                  <Button size="sm" className="bg-pink-500 hover:bg-pink-600 text-white">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Ready
                  </Button>
                </div>
              </div>

              {/* Caption preview */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-medium text-[#F1F5F9]">Caption Preview</p>
                  <Badge variant="secondary" className="bg-[#1E2D45] text-[#64748B] text-xs">
                    {todaysPost.hashtags} hashtags
                  </Badge>
                </div>
                <div className="bg-[#1C2333]/50 rounded-xl p-4 h-64 overflow-y-auto">
                  <p className="text-sm text-[#94A3B8] whitespace-pre-line">{todaysPost.caption}</p>
                </div>
                <div className="mt-3 flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 border-[#1E2D45] text-[#94A3B8] hover:text-[#F1F5F9]">
                    <FileText className="w-4 h-4 mr-1" />
                    Edit Caption
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 border-[#1E2D45] text-[#94A3B8] hover:text-[#F1F5F9]">
                    <Upload className="w-4 h-4 mr-1" />
                    Upload Image
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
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
                <div className="p-3 rounded-lg bg-pink-400/10">
                  <stat.icon className="w-5 h-5 text-pink-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Content Calendar - Takes 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-[#F1F5F9] flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Content Calendar
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="border-[#1E2D45] text-[#94A3B8] hover:text-[#F1F5F9]">
                    Week
                  </Button>
                  <Button variant="outline" size="sm" className="border-[#1E2D45] text-[#64748B]">
                    Month
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-7 gap-4">
                {contentCalendar.map((day) => (
                  <div key={day.day} className="text-center">
                    <p className="text-xs text-[#64748B] mb-2">{day.day}</p>
                    <div className="min-h-[100px] rounded-lg bg-[#1C2333]/50 p-2 space-y-2">
                      {day.posts.length > 0 ? (
                        day.posts.map((post, i) => (
                          <div
                            key={i}
                            className={`p-2 rounded-md ${post.color} opacity-80 hover:opacity-100 cursor-pointer transition-opacity`}
                          >
                            <p className="text-xs text-white truncate">{post.caption}</p>
                            <p className="text-xs text-white/70 mt-1">{post.time}</p>
                          </div>
                        ))
                      ) : (
                        <div className="h-full flex items-center justify-center">
                          <Plus className="w-4 h-4 text-[#64748B]/50" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Scheduled Posts
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {scheduledPosts.map((post) => (
                  <div
                    key={post.id}
                    className="flex gap-4 p-4 rounded-xl bg-[#1C2333]/50 hover:bg-[#1C2333] transition-colors cursor-pointer"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={post.media}
                        alt="Post preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#F1F5F9] line-clamp-2">{post.caption}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <Badge className="bg-pink-400/20 text-pink-400 text-xs">
                          {post.scheduledTime}
                        </Badge>
                        <span className="text-xs text-[#64748B]">#{post.hashtags} hashtags</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#64748B]" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Caption Library */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Caption Templates
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-2">
                {captionTemplates.map((template) => (
                  <div
                    key={template.name}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-[#1C2333]/50 cursor-pointer transition-colors"
                  >
                    <div>
                      <p className="text-sm text-[#F1F5F9]">{template.name}</p>
                      <p className="text-xs text-[#64748B]">Used {template.useCount}x · {template.lastUsed}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#64748B]" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Hashtag Groups */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] text-sm">Hashtag Groups</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-2">
                {hashtagGroups.map((group) => (
                  <div
                    key={group.name}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-[#1C2333]/50 cursor-pointer transition-colors"
                  >
                    <span className="text-sm text-[#94A3B8]">{group.name}</span>
                    <Badge variant="secondary" className="bg-[#1E2D45] text-[#64748B]">
                      {group.count}
                    </Badge>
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
              <p className="text-xs text-[#64748B] text-center">Drag & drop images here or click to browse</p>
              <Button variant="outline" size="sm" className="mt-4 border-[#1E2D45] text-[#94A3B8]">
                Browse Files
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}