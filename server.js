require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const path    = require('path');
const axios   = require('axios');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist')));

/* ─────────────────────────────────────────────
   Brevo (Sendinblue) API helper
   Uses v3 transactional email endpoint
   Docs: https://developers.brevo.com
───────────────────────────────────────────── */
async function sendBrevoEmail({ to, toName, fromName, fromEmail, subject, html, replyTo }) {
  await axios.post(
    'https://api.brevo.com/v3/smtp/email',
    {
      sender:  { name: fromName, email: fromEmail },
      to:      [{ email: to, name: toName || to }],
      subject,
      htmlContent: html,
      ...(replyTo ? { replyTo: { email: replyTo } } : {}),
    },
    {
      headers: {
        'accept':       'application/json',
        'content-type': 'application/json',
        'api-key':      process.env.BREVO_API_KEY,
      },
    }
  );
}

/* ─────────────────────────────────────────────
   Email 1 — Owner Notification
   Sent to: priyanshumahobia22@gmail.com
   Shows: name, email, subject, full message
   Has one-click Reply button
───────────────────────────────────────────── */
function ownerEmailHtml({ name, email, subject, message }) {
  return `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:'Segoe UI',Arial,sans-serif;">
  <div style="max-width:580px;margin:40px auto;background:#0f0f0f;border-radius:12px;overflow:hidden;border:1px solid rgba(201,169,97,0.25);">

    <!-- Top accent -->
    <div style="height:3px;background:linear-gradient(90deg,transparent,#c9a961,#e5d4a8,#c9a961,transparent);"></div>

    <!-- Header -->
    <div style="padding:2rem 2rem 1.5rem;border-bottom:1px solid rgba(201,169,97,0.18);">
      <p style="margin:0 0 .4rem;font-size:.65rem;letter-spacing:3px;text-transform:uppercase;color:#c9a961;">Portfolio Contact Form</p>
      <h1 style="margin:0;font-size:1.45rem;color:#f0ece4;font-weight:600;">New Message Received</h1>
    </div>

    <!-- Details table -->
    <div style="padding:1.8rem 2rem 1rem;">
      <table style="width:100%;border-collapse:collapse;margin-bottom:1.5rem;">
        <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
          <td style="padding:.65rem 0;font-size:.75rem;letter-spacing:1px;text-transform:uppercase;color:#6a6258;width:85px;">From</td>
          <td style="padding:.65rem 0;color:#f0ece4;font-weight:600;">${name}</td>
        </tr>
        <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
          <td style="padding:.65rem 0;font-size:.75rem;letter-spacing:1px;text-transform:uppercase;color:#6a6258;">Email</td>
          <td style="padding:.65rem 0;"><a href="mailto:${email}" style="color:#c9a961;text-decoration:none;">${email}</a></td>
        </tr>
        <tr>
          <td style="padding:.65rem 0;font-size:.75rem;letter-spacing:1px;text-transform:uppercase;color:#6a6258;">Subject</td>
          <td style="padding:.65rem 0;color:#f0ece4;">${subject}</td>
        </tr>
      </table>

      <!-- Message -->
      <p style="margin:0 0 .6rem;font-size:.75rem;letter-spacing:1px;text-transform:uppercase;color:#6a6258;">Message</p>
      <div style="background:#161616;border-left:3px solid #c9a961;border-radius:0 8px 8px 0;padding:1.2rem 1.4rem;color:#d0ccc4;line-height:1.85;font-size:.93rem;white-space:pre-wrap;">${message}</div>
    </div>

    <!-- Reply CTA -->
    <div style="padding:.5rem 2rem 2rem;">
      <a href="mailto:${email}?subject=Re: ${encodeURIComponent(subject)}"
        style="display:inline-block;padding:.72rem 1.6rem;background:#c9a961;color:#0a0a0a;border-radius:6px;text-decoration:none;font-weight:700;font-size:.83rem;letter-spacing:.8px;">
        Reply to ${name} →
      </a>
    </div>

    <!-- Footer note -->
    <div style="border-top:1px solid rgba(201,169,97,0.12);padding:.9rem 2rem;text-align:center;">
      <p style="margin:0;font-size:.7rem;color:#4a4238;">Sent from your Portfolio Contact Form</p>
    </div>

  </div>
</body>
</html>`;
}

/* ─────────────────────────────────────────────
   Email 2 — Professional Auto-Reply to User
   Sent to: the person who filled the form
───────────────────────────────────────────── */
function autoReplyHtml({ name }) {
  return `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:'Segoe UI',Arial,sans-serif;">
  <div style="max-width:580px;margin:40px auto;background:#0f0f0f;border-radius:12px;overflow:hidden;border:1px solid rgba(201,169,97,0.25);">

    <!-- Gold top bar -->
    <div style="height:3px;background:linear-gradient(90deg,transparent,#c9a961,#e5d4a8,#c9a961,transparent);"></div>

    <!-- Header -->
    <div style="padding:2.2rem 2rem 1.5rem;border-bottom:1px solid rgba(201,169,97,0.15);">
      <p style="margin:0 0 .5rem;font-size:.62rem;letter-spacing:3px;text-transform:uppercase;color:#c9a961;">MESSAGE CONFIRMATION</p>
      <h1 style="margin:0;font-size:1.4rem;color:#f0ece4;font-weight:600;line-height:1.3;">Thank You for Reaching Out</h1>
    </div>

    <!-- Body -->
    <div style="padding:2rem;">
      <p style="margin:0 0 1.2rem;color:#d0ccc4;font-size:.93rem;line-height:1.9;">Hello ${name},</p>
      <p style="margin:0 0 1.2rem;color:#d0ccc4;font-size:.93rem;line-height:1.9;">Your message has been successfully received. I value the opportunity to connect and discuss your ideas or inquiries.</p>
      <p style="margin:0 0 2rem;color:#d0ccc4;font-size:.93rem;line-height:1.9;">I will review the details carefully and get back to you with a thoughtful response at the earliest.</p>
      <p style="margin:0 0 2rem;color:#d0ccc4;font-size:.93rem;line-height:1.9;">I look forward to speaking with you.</p>

      <!-- Divider -->
      <div style="height:1px;background:linear-gradient(to right,rgba(201,169,97,0.35),transparent);margin-bottom:1.5rem;"></div>

      <!-- Signature -->
      <p style="margin:0 0 .2rem;color:#c9a961;font-weight:700;font-size:.93rem;letter-spacing:.3px;">Priyanshu Mahobia</p>
      <p style="margin:0 0 1.3rem;color:#6a6258;font-size:.8rem;letter-spacing:.5px;">B.Tech CSE &nbsp;·&nbsp; Full Stack Developer</p>

      <!-- Social links -->
      <div style="display:flex;gap:.8rem;flex-wrap:wrap;">
        <a href="https://github.com/Priyanshu-codex" target="_blank"
          style="color:#6a6258;font-size:.78rem;text-decoration:none;letter-spacing:.3px;">GitHub</a>
        <span style="color:#2a2a2a;font-size:.78rem;">|</span>
        <a href="https://www.linkedin.com/in/priyanshu-mahobia-b71b85309" target="_blank"
          style="color:#6a6258;font-size:.78rem;text-decoration:none;letter-spacing:.3px;">LinkedIn</a>
        <span style="color:#2a2a2a;font-size:.78rem;">|</span>
        <a href="https://x.com/PriyanshuM30952" target="_blank"
          style="color:#6a6258;font-size:.78rem;text-decoration:none;letter-spacing:.3px;">Twitter</a>
      </div>
    </div>

    <!-- Footer -->
    <div style="border-top:1px solid rgba(201,169,97,0.12);padding:.9rem 2rem;text-align:center;">
      <p style="margin:0;font-size:.68rem;color:#3a3228;">This is an automated reply. Please do not respond to this email.</p>
    </div>

  </div>
</body>
</html>`;
}

/* ─────────────────────────────────────────────
   POST /api/contact
───────────────────────────────────────────── */
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message)
    return res.status(400).json({ error: 'All fields are required.' });

  const SENDER_EMAIL = process.env.SENDER_EMAIL || 'priyanshumahobia22@gmail.com';
  const OWNER_EMAIL  = process.env.RECIPIENT_EMAIL || 'priyanshumahobia22@gmail.com';

  try {

    // ── Email 1: Notify owner (you) ──
    await sendBrevoEmail({
      to:          OWNER_EMAIL,
      toName:      'Priyanshu Mahobia',
      fromName:    'Portfolio Contact',
      fromEmail:   SENDER_EMAIL,
      subject:     `New Message: ${subject}`,
      html:        ownerEmailHtml({ name, email, subject, message }),
      replyTo:     email,                  // hit Reply → goes to visitor
    });

    // ── Email 2: Auto-reply thank you to the user ──
    await sendBrevoEmail({
      to:          email,
      toName:      name,
      fromName:    'Priyanshu Mahobia',
      fromEmail:   SENDER_EMAIL,
      subject:     'Thank You for Reaching Out',
      html:        autoReplyHtml({ name }),
    });

    res.json({ success: true, message: 'Emails sent successfully!' });

  } catch (err) {
    console.error('Brevo error:', err?.response?.data || err.message);
    res.status(500).json({ error: 'Failed to send email. Check your BREVO_API_KEY.' });
  }
});

// Catch-all: serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Portfolio live at http://localhost:${PORT}`));
