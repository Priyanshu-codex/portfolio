# Priyanshu Mahobia — Portfolio 🚀

Fully animated React portfolio with Node.js + Express backend and Resend email system.

## 🛠 Tech Stack
- **Frontend**: React + Vite (animations, fully mobile responsive)
- **Backend**: Node.js + Express
- **Email**: Resend (modern email API)

## 📁 Project Structure
```
portfolio/
├── src/
│   └── main.jsx            ← React entry point
├── portfolio-react.jsx     ← Main React component (entire site)
├── index.html              ← HTML template
├── vite.config.js          ← Vite config
├── server.js               ← Express backend (Resend emails)
├── package.json
├── .env.example            ← Copy to .env and fill in
└── .gitignore
```

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Setup environment
```bash
cp .env.example .env
```
Fill in your `.env`:
```
RESEND_API_KEY=re_your_key_here
RECIPIENT_EMAIL=priyanshumahobia22@gmail.com
PORT=3000
```

### 3. Development (frontend only)
```bash
npm run dev
# Open http://localhost:5173
```

### 4. Production (full stack)
```bash
npm run build     # Build React
npm start         # Start Express at http://localhost:3000
```

## 📧 Resend Setup (Free — 3,000 emails/month)
1. Go to **resend.com** → Sign up (free)
2. **API Keys** → Create API Key → Copy it
3. Paste into `.env` as `RESEND_API_KEY`
4. ⚠️ Free tier uses `onboarding@resend.dev` as sender
5. To use your own domain (e.g. `noreply@yourdomain.com`), add & verify your domain in Resend

## 🌐 Deploy to Render (Free)
1. Push code to GitHub
2. Go to **render.com** → New Web Service
3. Connect your GitHub repo
4. Settings:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `node server.js`
5. Add Environment Variables:
   - `RESEND_API_KEY` = your key
   - `RECIPIENT_EMAIL` = priyanshumahobia22@gmail.com
6. Deploy! ✅ Live at `https://priyanshu-portfolio.onrender.com`
