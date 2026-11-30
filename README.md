# ⚡ RizeX Multi-Tenant EMS — Next.js Frontend

Modern decoupled Frontend for RizeX Multi-Tenant Education Management SaaS.

Built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, **Tailwind CSS**, and **Lucide React**.

---

## 🚀 Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variable
# Copy .env.example to .env.local
cp .env.example .env.local

# Default local backend URL:
# NEXT_PUBLIC_API_URL=http://localhost:5000

# 3. Start development server (Port 3000)
npm run dev
```

Visit: `http://localhost:3000`
- **Landing Page & Health Monitor**: `http://localhost:3000`
- **1-Click Multi-Role Login**: `http://localhost:3000/login`
- **Central KPI Dashboard**: `http://localhost:3000/dashboard`

---

## 🌐 Cloud Deployment (Vercel / Netlify / Cloudflare Pages)

### Deploy to Vercel (Recommended):
1. Push this repository (`LMS-Frontend`) to GitHub.
2. Import repository into [Vercel](https://vercel.com).
3. **Framework Preset**: Next.js (Auto-detected).
4. **Environment Variables**:
   ```env
   NEXT_PUBLIC_API_URL=https://<your-deployed-backend-url>
   ```
   *(e.g., `https://api-service.onrender.com` or `https://api.yourdomain.com`)*
5. Click **Deploy**!

---

## 📦 Push to Your Own GitHub Repository

```bash
git init
git add .
git commit -m "feat: initial commit for standalone LMS Next.js Frontend"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-frontend-repo>.git
git push -u origin main
```

---

## 🛠️ Build Commands

```bash
# Build production bundle
npm run build

# Start production server
npm start
```
