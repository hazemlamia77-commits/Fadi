# فادي أبو شلانفاه · Fadi Realty — Dubai Real Estate Website

A premium **gold & black** real-estate website for [fadi.realty](https://instagram.com/fadi.realty) with a built-in **CRM system** (username/password login).

## ✨ Features

### Public website (Arabic · RTL)
| Page | Path | Description |
|---|---|---|
| Home | `/` | Hero with smart search, featured projects, services, stats counters, testimonials, market teaser, CTA |
| Projects | `/projects` | **Smart advanced filtering**: text search, type, area, status, dual-range price slider, bedrooms, handover year, amenities, 6 sort modes, grid/list view, active-filter pills, shareable URL params |
| Project detail | `/projects/[slug]` | Gallery, specs, highlights, amenities, payment-plan breakdown, monthly estimate, sticky contact card, inquiry form, similar projects |
| Services | `/services` | 6 services + 5-step process |
| About | `/about` | Bio, journey timeline, values, official credentials (ORN 74120) |
| Market insights | `/market`, `/market/[slug]` | Articles / market analysis |
| Testimonials | `/testimonials` | Client reviews with rating summary |
| Contact | `/contact` | Inquiry form (writes directly into the CRM), channels, office info |

### CRM system (`/crm/login`)
- **Login**: `admin` / `admin123` (change it in Settings → Change Password)
- **Dashboard**: KPI cards, sales-pipeline funnel, lead sources, recent leads, upcoming tasks
- **Leads**: search/filter, stage pipeline, priorities, notes timeline, add/edit/delete
- **Projects**: full CRUD — edits reflect instantly on the public site
- **Inbox**: contact-form messages → convert to lead, WhatsApp reply
- **Tasks**: calls/meetings/viewings with due dates
- **Settings**: site contact info (shown in footer/header), profile, password

Sessions use HMAC-signed HTTP-only cookies; passwords are salted SHA-256.

## 🛠 Stack
- **Next.js 15** (App Router) · React 19 · TypeScript
- **Tailwind CSS 3** — gold (`#D4AF37`) / black (`#0A0A0B`) design system
- **Fontsource**: Tajawal · Reem Kufi · Playfair Display (self-hosted, no CDN)
- JSON file database (`data/db.json`, auto-seeded on first run)

## 🚀 Run

```bash
npm install
npm run dev        # http://localhost:3000
```

Production: `npm run build && npm start`.

## 📁 Structure
```
src/
  app/
    (site)/            # public pages (navbar + footer layout)
    crm/login          # login screen
    crm/(app)          # authenticated CRM shell
    api/               # auth, contact, leads, projects, messages, tasks, settings
  components/site/     # Navbar, Footer, Hero, ProjectCard, ProjectsExplorer…
  components/crm/      # CrmShell, ui (badges, modals)
  lib/                 # db, auth, seed data, content, format helpers
public/images/         # generated project photography + portrait
```
