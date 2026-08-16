# 🚀 EventLink Enterprise SaaS Platform

**EventLink** is a modern, full-stack multi-tenant event management and ticketing platform built with **Next.js 14 (App Router)**, **TypeScript**, **Prisma ORM**, **MongoDB Atlas**, **NextAuth.js**, **Upstash Redis**, and **Stripe Connect**.

---

## ✨ Features

- 🏢 **Multi-Tenant Organizations**: Support for event production companies, enterprise clients, and independent organizers.
- 🎟️ **Multi-Tier Ticketing**: Define custom ticket tiers (Early Bird, General Admission, VIP, Virtual Pass) with capacity controls and QR code ticket generation.
- 📺 **Live Stream Hub**: Interactive virtual event streaming rooms with real-time status management (Draft, Upcoming, Live, Ended, Archived).
- 💳 **Stripe Connect Integration**: Automated payout splits in Sri Lankan Rupees (LKR) with financial ledger tracking.
- 🔐 **Authentication & RBAC**: NextAuth.js credentials and SAML Enterprise SSO support with Role-Based Access Control (`ADMIN`, `ORGANIZER`, `ATTENDEE`).
- ⚡ **High Performance & Security**: Upstash Redis caching, encrypted MongoDB Atlas data security, and Tailwind CSS glassmorphism UI.
- 🌐 **Netlify Deployment Ready**: Pre-configured `netlify.toml` with `@netlify/plugin-nextjs` and Prisma client build hooks.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Lucide Icons](https://lucide.dev/)
- **Database & ORM**: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) with [Prisma ORM](https://www.prisma.io/)
- **Authentication**: [NextAuth.js v4](https://next-auth.js.org/) & [Bcrypt.js](https://github.com/dcodeIO/bcrypt.js)
- **Cache & Rate Limiting**: [Upstash Redis](https://upstash.com/)
- **Payments**: [Stripe Connect](https://stripe.com/) (LKR Settlement Support)
- **Deployment**: [Netlify](https://www.netlify.com/)

---

## 🚀 Getting Started Locally

### 1. Prerequisites

- Node.js 18+ and `npm`
- MongoDB Atlas cluster URL or local MongoDB instance

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/Ginura1256/mem-demo.git
cd mem-demo
npm install
```

### 3. Environment Variables

Create a `.env` file in the root directory (refer to `.env.example`):

```env
# Database (MongoDB Atlas)
DATABASE_URL="mongodb+srv://<username>:<password>@cluster0.mongodb.net/eventlink_db?retryWrites=true&w=majority"

# Upstash Redis
UPSTASH_REDIS_REST_URL="https://your-redis-instance.upstash.io"
UPSTASH_REDIS_REST_TOKEN="your-upstash-token"

# Authentication (NextAuth.js)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="super-secret-key-change-in-production"

# Stripe Connect (LKR Settlement)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
```

### 4. Database Setup

Generate the Prisma Client:

```bash
npm run prisma:generate
```

Push schema to MongoDB Atlas:

```bash
npm run prisma:push
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Build & Netlify Deployment

### Local Production Build Test

```bash
npm run build
```

### Deploy to Netlify

1. Push your repository to GitHub: `https://github.com/Ginura1256/mem-demo.git`
2. Connect your repo on [Netlify](https://app.netlify.com/).
3. Netlify will read `netlify.toml` automatically:
   - **Build Command**: `npm run build` (`prisma generate && next build`)
   - **Publish Directory**: `.next`
4. Set environment variables (`DATABASE_URL`, `NEXTAUTH_SECRET`, etc.) in Netlify Site Settings.

---

## 📄 License

MIT License. Built for EventLink Enterprise.
