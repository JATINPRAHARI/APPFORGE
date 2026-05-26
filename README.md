# ⚡ AppForge — AI Compiler System

An AI-powered compiler that converts natural language prompts into complete, validated, executable application configurations using a 5-stage pipeline.

---

## 🚀 Quick Start (3 steps)

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Add your API key
```bash
# Copy the example env file
cp .env.example .env
```
Then open `.env` and replace `sk-ant-YOUR_API_KEY_HERE` with your real key from [console.anthropic.com](https://console.anthropic.com)

### Step 3 — Run
```bash
npm run dev
```
Open **http://localhost:5173** ✅

---

## 🌐 Deploy to Vercel

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → Import your repo
3. Add environment variable in Vercel dashboard:
   - **Settings → Environment Variables**
   - Name: `VITE_ANTHROPIC_KEY`
   - Value: your Anthropic API key
4. Click **Deploy**

---

## 📁 Project Structure

```
appforge/
├── api/
│   └── claude.js          ← Vercel serverless proxy (keeps API key secure)
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx            ← Main application (5-stage pipeline)
│   ├── main.jsx           ← React entry point
│   └── index.css          ← Global reset styles
├── .env.example           ← Copy this to .env and add your key
├── .gitignore             ← Keeps .env out of GitHub
├── index.html
├── package.json
├── vercel.json            ← Vercel routing config
└── vite.config.js         ← Dev server with API proxy
```

---

## 🔧 Pipeline Stages

| Stage | What it does |
|-------|-------------|
| 01 Intent extraction | Parses prompt → structured JSON (features, users, domain, clarity) |
| 02 System design | Generates architecture, entities, API endpoints, RBAC |
| 03 Schema generation | DB schema, OpenAPI spec, UI pages, Auth rules |
| 04 Validation & repair | Cross-consistency checks, auto-repairs mismatches |
| 05 Runtime preview | Interactive app preview with real data |

---

## ⚠️ Security

- **Never commit `.env`** — it's in `.gitignore`
- **Never share your API key** in chat, code, or GitHub
- The `api/claude.js` serverless function keeps your key server-side on Vercel
