# Priyanshu Mahobia — Portfolio

Fully animated React portfolio with Node.js + Express backend and Brevo transactional email.

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React, Vite                         |
| Backend   | Node.js, Express.js                 |
| Database  | MySQL (projects)                    |
| Email     | Brevo API (transactional email)     |
| Styling   | CSS Variables, custom animations    |

---

## Project Structure

```
portfolio/
├── src/
│   └── main.jsx               ← React entry point
├── portfolio-react.jsx        ← Main React component (entire site)
├── index.html                 ← HTML template
├── vite.config.js             ← Vite configuration
├── server.js                  ← Express backend + Brevo email
├── package.json               ← Dependencies
├── .env.example               ← Environment variable template
├── .gitignore
└── README.md
```

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Setup environment
```bash
cp .env.example .env
```

Fill in your `.env` file:
```env
BREVO_API_KEY=xkeysib-your-api-key-here
SENDER_EMAIL=priyanshumahobia22@gmail.com
RECIPIENT_EMAIL=priyanshumahobia22@gmail.com
PORT=3000
```

### 3. Development (frontend only)
```bash
npm run dev
# Opens http://localhost:5173
```

### 4. Production (full stack with email)
```bash
npm run build       # Build React app → /dist
npm start           # Start Express server at http://localhost:3000
```

---

## Brevo Email Setup (Free — 300 emails/day)

Brevo (formerly Sendinblue) powers both emails sent on contact form submission.

### Step 1 — Create a Brevo account
1. Go to **https://app.brevo.com** and sign up for free
2. No credit card required — 300 emails/day on free plan

### Step 2 — Generate an API Key
1. Click your **profile icon** (top right) → **SMTP & API**
2. Go to the **API Keys** tab
3. Click **Generate a New API Key**
4. Give it a name (e.g. `portfolio`) → **Generate**
5. Copy the key — it starts with `xkeysib-...`
6. Paste it in `.env` as `BREVO_API_KEY`

### Step 3 — Verify your sender email
1. In Brevo go to: **Senders & IPs → Senders**
2. Click **Add a New Sender**
3. Enter `priyanshumahobia22@gmail.com` as sender email
4. Brevo will send a verification email — click the link to confirm
5. Once verified, this email can be used as `SENDER_EMAIL`

### How it works

When someone submits the contact form, **two emails** are sent automatically:

| # | To | Subject | Content |
|---|-----|---------|---------|
| 1 | You (owner) | `New Message: [subject]` | Visitor name, email, message + Reply button |
| 2 | Visitor (auto-reply) | `Thank You for Reaching Out` | Professional thank you message from Priyanshu |

---

## Deploy to Render (Free Hosting)

1. Push your code to a GitHub repository
2. Go to **https://render.com** → **New Web Service**
3. Connect your GitHub repo
4. Configure:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `node server.js`
5. Add Environment Variables (under **Environment** tab):
   ```
   BREVO_API_KEY      = xkeysib-your-key-here
   SENDER_EMAIL       = priyanshumahobia22@gmail.com
   RECIPIENT_EMAIL    = priyanshumahobia22@gmail.com
   PORT               = 3000
   ```
6. Click **Create Web Service** → Live in ~2 minutes ✅

---

## Deploy to Railway

1. Go to **https://railway.app** → New Project → Deploy from GitHub
2. Select your repo
3. Add the same environment variables listed above
4. Railway auto-detects Node.js — no extra config needed ✅

---

## Contact

**Priyanshu Mahobia**
- GitHub: [github.com/Priyanshu-codex](https://github.com/Priyanshu-codex)
- LinkedIn: [linkedin.com/in/priyanshu-mahobia-b71b85309](https://www.linkedin.com/in/priyanshu-mahobia-b71b85309)
- Email: priyanshumahobia22@gmail.com
