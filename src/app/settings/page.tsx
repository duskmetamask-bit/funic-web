import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Settings,
  Bot,
  Link,
  Bell,
  User,
  Shield,
  Key,
  Globe,
  Mail,
  Camera,
  Building2,
  Save,
  RefreshCw,
  Trash2,
  ChevronRight,
  ExternalLink,
  CheckCircle,
} from 'lucide-react';

const integrations = [
  { name: 'Telegram', desc: 'Bot notifications & commands', icon: Mail, connected: true, color: 'text-blue-400' },
  { name: 'Instagram', desc: 'Meta Graph API access', icon: Camera, connected: false, color: 'text-pink-400' },
  { name: 'GitHub', desc: 'Vault repository sync', icon: Link, connected: true, color: 'text-emerald-400' },
];

const businesses = [
  { name: 'Grow & Engage Therapy Services', type: 'Instagram', icon: Camera, color: 'text-pink-400' },
  { name: 'Palm Swimwear', type: 'E-commerce', icon: Building2, color: 'text-orange-400' },
  { name: 'Hohm Property Group', type: 'Real Estate', icon: Building2, color: 'text-purple-400' },
];

export default function SettingsPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-[#1C2333]">
              <Settings className="w-5 h-5 text-[#94A3B8]" />
            </div>
            <h1 className="text-2xl font-semibold text-[#F1F5F9]">Settings</h1>
          </div>
          <p className="text-[#94A3B8]">Configure Funic agent and integrations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Sections - Takes 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] flex items-center gap-2">
                <User className="w-4 h-4" />
                Owner Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-[#64748B]">Name</Label>
                  <Input defaultValue="Finlay" className="mt-1 bg-[#1C2333] border-[#1E2D45] text-[#F1F5F9]" />
                </div>
                <div>
                  <Label className="text-[#64748B]">Email</Label>
                  <Input defaultValue="finlay@growengagetherapy.com" className="mt-1 bg-[#1C2333] border-[#1E2D45] text-[#F1F5F9]" />
                </div>
              </div>
              <div>
                <Label className="text-[#64748B]">Timezone</Label>
                <Input defaultValue="Australia/Perth (AWST +8)" className="mt-1 bg-[#1C2333] border-[#1E2D45] text-[#F1F5F9]" />
              </div>
            </CardContent>
          </Card>

          {/* Integrations */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] flex items-center gap-2">
                <Link className="w-4 h-4" />
                Integrations
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {integrations.map((integration) => (
                <div
                  key={integration.name}
                  className="flex items-center justify-between p-4 rounded-xl bg-[#1C2333]/50"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${integration.color.replace('text-', 'bg-')}/10`}>
                      <integration.icon className={`w-4 h-4 ${integration.color}`} />
                    </div>
                    <div>
                      <p className="text-sm text-[#F1F5F9]">{integration.name}</p>
                      <p className="text-xs text-[#64748B]">{integration.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {integration.connected ? (
                      <Badge className="bg-emerald-500/20 text-emerald-400">Connected</Badge>
                    ) : (
                      <Badge className="bg-[#1E2D45] text-[#64748B]">Not connected</Badge>
                    )}
                    <Button variant="outline" size="sm" className="border-[#1E2D45] text-[#94A3B8] hover:text-[#F1F5F9]">
                      {integration.connected ? 'Configure' : 'Connect'}
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* API Keys */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] flex items-center gap-2">
                <Key className="w-4 h-4" />
                API Keys
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label className="text-[#64748B]">GitHub Token</Label>
                <div className="flex gap-2 mt-1">
                  <Input type="password" defaultValue="ghp_••••••••••••" className="bg-[#1C2333] border-[#1E2D45] text-[#F1F5F9]" />
                  <Button variant="outline" className="border-[#1E2D45] text-[#94A3B8] hover:text-[#F1F5F9]">
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div>
                <Label className="text-[#64748B]">Telegram Bot Token</Label>
                <div className="flex gap-2 mt-1">
                  <Input type="password" defaultValue="••••••••••••••••••••" className="bg-[#1C2333] border-[#1E2D45] text-[#F1F5F9]" />
                  <Button variant="outline" className="border-[#1E2D45] text-[#94A3B8] hover:text-[#F1F5F9]">
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Businesses */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] text-sm">Managed Businesses</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                {businesses.map((business) => (
                  <div
                    key={business.name}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1C2333]/50 cursor-pointer transition-colors"
                  >
                    <div className={`p-2 rounded-lg ${business.color.replace('text-', 'bg-')}/10`}>
                      <business.icon className={`w-4 h-4 ${business.color}`} />
                    </div>
                    <div>
                      <p className="text-sm text-[#F1F5F9]">{business.name}</p>
                      <p className="text-xs text-[#64748B]">{business.type}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#64748B] ml-auto" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Vault Connection */}
          <Card className="card-glass border border-[#1E2D45] rounded-xl">
            <CardHeader className="border-b border-[#1E2D45] px-6 py-4">
              <CardTitle className="text-[#F1F5F9] text-sm">Vault Connection</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div>
                <p className="text-xs text-[#64748B] mb-1">Repository</p>
                <p className="text-sm text-[#F1F5F9]">duskmetamask-bit/emvy-vault</p>
              </div>
              <div>
                <p className="text-xs text-[#64748B] mb-1">Branch</p>
                <p className="text-sm text-[#F1F5F9]">main</p>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span className="text-sm text-emerald-400">Synced</span>
              </div>
              <Button variant="outline" className="w-full border-[#1E2D45] text-[#94A3B8] hover:text-[#F1F5F9]">
                <RefreshCw className="w-4 h-4 mr-2" />
                Force Sync
              </Button>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="card-glass border border-red-500/30 rounded-xl">
            <CardHeader className="border-b border-red-500/30 px-6 py-4">
              <CardTitle className="text-red-400 text-sm flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Danger Zone
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              <Button variant="outline" className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10">
                <RefreshCw className="w-4 h-4 mr-2" />
                Reset Vault
              </Button>
              <Button variant="outline" className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10">
                <Trash2 className="w-4 h-4 mr-2" />
                Clear Sessions
              </Button>
            </CardContent>
          </Card>

          {/* Save Button */}
          <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
            <Save className="w-4 h-4 mr-2" />
            Save Settings
          </Button>
        </div>
      </div>
    </div>
  );
}