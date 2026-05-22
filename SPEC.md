# Funic Command Center — Web UI

## Overview

A Next.js 14 web dashboard for managing all Funic AI agent operations across Finlay's 3 businesses. Deployed on Vercel with GitHub integration for auto-deploys.

**Repo:** `funic-agent/funic-web`
**Hosting:** Vercel
**Stack:** Next.js 14 · TypeScript · Tailwind CSS · shadcn/ui

---

## Design Language

### Aesthetic Direction
**Dark Command Center** — Inspired by high-end SaaS dashboards (Linear, Vercel, Raycast). Deep space navy backgrounds, glowing accent borders, glass morphism cards. Professional but with personality — not corporate boring.

### Color Palette
```
--bg-primary:     #090E17   (deep space navy)
--bg-secondary:   #111827   (card backgrounds)
--bg-tertiary:    #1C2333   (elevated surfaces)
--border:         #1E2D45   (subtle borders)
--text-primary:   #F1F5F9   (headings, important text)
--text-secondary: #94A3B8   (body text, labels)
--text-muted:     #64748B   (hints, metadata)
--accent-blue:    #3B82F6   (primary actions, links)
--accent-glow:    #60A5FA   (hover states, glows)
--accent-teal:    #14B8A6   (success, online indicators)
--accent-amber:   #F59E0B   (warnings, pending)
--accent-red:     #EF4444   (errors, critical)
--accent-purple:  #8B5CF6   (Hohm Property)
--accent-orange:  #F97316   (Palm Swimwear)
--accent-pink:    #EC4899   (Grow & Engage Therapy)
```

### Typography
- **Headings:** Inter (weight 600-700)
- **Body:** Inter (weight 400-500)
- **Mono/code:** JetBrains Mono (for data, IDs, timestamps)

### Spatial System
- Base unit: 4px
- Card padding: 24px
- Section gaps: 32px
- Border radius: 12px (cards), 8px (buttons), 6px (inputs)

### Motion
- Page transitions: fade + slight upward slide (200ms ease-out)
- Card hover: border glow intensifies (150ms)
- Status indicators: gentle pulse (2s infinite)
- Skeleton loaders for async content

---

## Layout & Structure

### Global Shell
```
┌─────────────────────────────────────────────────────────┐
│  SIDEBAR (240px fixed)  │  MAIN CONTENT AREA            │
│  ─────────────────────  │  ─────────────────────────   │
│  Logo + "Funic"         │  Page header + actions        │
│  ─────────────────────  │                               │
│  Navigation items       │  Page content                 │
│  (icon + label)         │                               │
│  ─────────────────────  │                               │
│  Business status dots   │                               │
│  ─────────────────────  │                               │
│  Vault sync status      │                               │
│  (bottom pinned)        │                               │
└─────────────────────────────────────────────────────────┘
```

### Navigation Items
1. **Dashboard** — Overview of all 3 businesses
2. **Therapy IG** — Grow & Engage Instagram management
3. **Palm Swimwear** — E-commerce CS queue
4. **Hohm Property** — Real estate workflows
5. **Vault** — File browser / document management
6. **Scheduler** — Cron job management
7. **Settings** — Configuration, integrations

---

## Pages

### 1. Dashboard (`/`)
**Purpose:** At-a-glance status of everything Funic manages.

**Sections:**
- **Hero Stats Row:** 3 business cards showing key metrics
  - Therapy IG: followers, posts this week, engagement rate
  - Palm Swimwear: open inquiries, avg response time
  - Hohm Property: leads this week, newsletter subscribers
- **Recent Activity Feed:** Last 10 actions across all businesses (timestamp, action, business)
- **Upcoming:** Next scheduled tasks (cron jobs, content drops)
- **Quick Actions:** "Post to IG", "Generate Report", "Sync Vault"

### 2. Therapy IG (`/therapy`)
**Purpose:** Instagram content management for Grow & Engage Therapy Services.

**Sections:**
- **Content Calendar:** Visual week/month grid showing scheduled posts
- **Caption Library:** Saved caption templates, hashtags groups
- **Post Queue:** Pending posts with preview cards
- **Stats Overview:** follower growth, engagement trends (static placeholder for now)
- **Upload Zone:** Drag-drop image upload → saves to vault `funic/therapy/content/`

### 3. Palm Swimwear (`/palm`)
**Purpose:** Customer service queue for e-commerce inquiries.

**Sections:**
- **Inquiry Queue:** Cards showing customer name, question, timestamp, status badge
  - Status: New (amber), In Progress (blue), Resolved (teal)
- **Quick Reply Templates:** Size guide responses, common answers
- **Size Calculator:** Interactive tool — customer measurement → recommended size
- **Stats:** Response time avg, resolution rate

### 4. Hohm Property (`/hohm`)
**Purpose:** Real estate newsletter generation and lead management.

**Sections:**
- **Newsletter Generator:** 
  - Market Report builder (date range, suburbs, data source)
  - What's On builder (suburbs, categories)
  - Preview pane + "Generate" button → saves HTML to vault
- **Active Leads:** Table of inquiries, status, follow-up date
- **Subscriber Count:** Static display (placeholder for now)
- **Template Preview:** Shows last generated newsletter

### 5. Vault (`/vault`)
**Purpose:** File browser for the Obsidian vault `funic/` folder.

**Features:**
- Tree view of `funic/` directory (read from GitHub API or local sync)
- File preview panel (markdown rendered)
- Upload files to specific folders
- Last sync timestamp + manual sync button

### 6. Scheduler (`/scheduler`)
**Purpose:** Manage cron jobs (view status, pause/resume, trigger manual run).

**Sections:**
- **Job Cards:** Name, schedule, last run, next run, status badge
  - Hohm Daily Newsletter (1PM)
  - Hohm What's On (2PM)
- **Controls:** Pause/Resume button, "Run Now" button
- **Run History:** Last 5 runs per job with status

### 7. Settings (`/settings`)
**Sections:**
- **Integrations:** Telegram bot token, Instagram access (placeholder), Airtable API
- **Business Info:** Finlay's business names, contact details
- **Appearance:** Theme toggle (dark only for now, but structure for light)
- **GitHub:** Repo URL, sync status, force push/pull buttons
- **Danger Zone:** Reset vault, clear sessions

---

## Component Inventory

### Sidebar Navigation
- Fixed 240px width, full viewport height
- Dark bg (`--bg-secondary`)
- Active item: `--accent-blue` left border + text + subtle glow bg
- Hover: border glow animation

### Stat Card
- Glass morphism: `bg-secondary/80 backdrop-blur border border-[--border]`
- Business-colored accent dot (pink/orange/purple)
- Large metric number + label below
- Hover: border brightens

### Activity Feed Item
- Left: colored dot (by business) + timestamp
- Center: action description
- Right: business tag pill

### Cron Job Card
- Job name + icon
- Schedule time badge
- Status indicator (pulsing dot: green=active, amber=paused, red=failed)
- Next run countdown
- Action buttons: Pause/Resume, Run Now

### File Tree (Vault Browser)
- Folder: chevron + folder icon
- File: document icon + filename
- Expand/collapse with animation
- Selected state: `--accent-blue` background

### Content Calendar Cell
- Date number top-left
- Post thumbnail if content exists
- Dots for multiple posts that day

### Inquiry Card (Palm Swimwear)
- Customer name + avatar placeholder
- Question snippet (truncated)
- Status badge
- Timestamp
- Hover: expand to show full conversation

---

## Technical Approach

### Framework & Tooling
- **Next.js 14** with App Router
- **TypeScript** strict mode
- **Tailwind CSS** for styling
- **shadcn/ui** for base components (customized to dark theme)
- **Lucide React** for icons
- **next-themes** for dark/light mode (dark default)

### Project Structure
```
funic-web/
├── app/
│   ├── layout.tsx          # Shell with sidebar
│   ├── page.tsx            # Dashboard
│   ├── therapy/page.tsx
│   ├── palm/page.tsx
│   ├── hohm/page.tsx
│   ├── vault/page.tsx
│   ├── scheduler/page.tsx
│   └── settings/page.tsx
├── components/
│   ├── ui/                 # shadcn components
│   ├── layout/             # Sidebar, header
│   ├── dashboard/          # Dashboard-specific
│   ├── therapy/            # Therapy IG components
│   ├── palm/               # Palm Swimwear components
│   ├── hohm/               # Hohm Property components
│   ├── vault/              # Vault browser components
│   └── scheduler/           # Cron job components
├── lib/
│   ├── utils.ts            # cn(), formatters
│   ├── vault-api.ts        # GitHub API helpers
│   └── funic-data.ts       # Static/mock data for businesses
├── styles/
│   └── globals.css         # CSS variables, base styles
├── public/
│   └── favicon.svg
├── SPEC.md
├── package.json
└── next.config.js
```

### Data Strategy
- **Static mock data** for v1 — structure is real, data is realistic placeholder
- **GitHub API** for vault file browsing (read raw content from `duskmetamask-bit/emvy-vault`)
- **Hermes API integration** via REST for cron job status (future)

### Deployment
- Vercel: auto-deploy from GitHub repo
- Environment variables for: `GITHUB_TOKEN`, `TELEGRAM_BOT_TOKEN`
- Preview deployments for PRs

### GitHub Integration
- Repo: `funic-agent/funic-web` (new repo to be created)
- Auto-deploy on push to `main`
- Preview deployments for branches

---

## Implementation Order

1. **Scaffold Next.js** with Tailwind + shadcn/ui
2. **Dark theme setup** — CSS variables, global styles
3. **Shell layout** — Sidebar navigation, page structure
4. **Dashboard page** — Stats, activity feed, quick actions
5. **Scheduler page** — Job cards connected to live cron data (or mock)
6. **Therapy page** — Content calendar UI
7. **Palm page** — Inquiry queue cards
8. **Hohm page** — Newsletter generator UI
9. **Vault page** — File tree browser
10. **Settings page** — Integration forms
11. **Polish** — Animations, loading states, responsive
12. **Deploy** — Vercel + GitHub connect

---

## Quality Standards

- **No placeholder text** — all UI copy must be meaningful
- **Responsive** — works on mobile (sidebar collapses to hamburger)
- **Loading states** — skeleton shimmer for async content
- **Error states** — friendly messages with retry actions
- **Consistent** — same component patterns across all pages