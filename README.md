# QuickHire — Job Board Frontend

A fully responsive job board web application built with **Next.js 16**, **TypeScript**, and **Tailwind CSS v4**. Includes a public-facing landing page, job listings, job detail pages, and a complete authentication flow.

---

## ✨ Features

- **Landing Page** — Hero, Explore Categories, Featured Companies, Featured Jobs, Latest Jobs, Start Posting CTA, Footer (fully mobile responsive)
- **Jobs Page** — Search, filter by category / location / type, paginated listings
- **Job Detail Page** — Full job description with an application form
- **Auth Flow** — Sign Up → Email Verification → Sign In → Forgot / Reset Password
- **Redux Toolkit + RTK Query** — Centralised state management with token refresh logic
- **Dark / Light Theme** — via `next-themes`

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| State / Data | Redux Toolkit, RTK Query |
| HTTP | Axios (with auto token refresh) |
| UI Components | Radix UI, shadcn/ui, Framer Motion |
| Icons | Lucide React, MUI Icons |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm
- Backend API running 

### Installation

```bash
# 1. Navigate to the project directory
cd my-app

# 2. Install dependencies
npm install

# 3. Copy the environment file and fill in values
cp .env.example .env.local

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

---

## 🔐 Environment Variables

Create a `.env.local` file in the `my-app/` directory:

```env
# Base URL of the backend API
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
```
