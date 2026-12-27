const crypto = require('crypto');
const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const STATIC_DIR = __dirname;

const BLOCKED_FILES = new Set(['/server.js', '/package.json', '/package-lock.json', '/metadata.json']);
const VALID_SERVICES = new Set(['Building', 'Painting', 'Remodeling & Repairs', 'Renovations', 'General Inquiry']);

const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 8;
const rateBuckets = new Map();
const MAX_INQUIRIES = 500;
const inquiries = [];

app.use(express.json({ limit: '32kb' }));

app.use((req, res, next) => {
  const normalizedPath = req.path.toLowerCase();
  if (BLOCKED_FILES.has(normalizedPath)) {
    return res.status(404).send('Not found');
  }
  return next();
});

function isRateLimited(ip) {
  const now = Date.now();
  const bucket = rateBuckets.get(ip) || [];
  const recent = bucket.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  if (rateBuckets.size > 2000) {
    const oldestKey = rateBuckets.keys().next().value;
    rateBuckets.delete(oldestKey);
  }
  return false;
}

function cleanText(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

app.post('/api/contact', (req, res) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a few minutes or message us directly on WhatsApp.'
    });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};

  // Honeypot check to quietly discard automated spam submissions
  if (typeof body.company_website === 'string' && body.company_website.trim() !== '') {
    return res.status(200).json({
      ok: true,
      reference: 'RE-OK',
      message: 'Thank you for your message. We will be in touch soon.'
    });
  }

  const name = cleanText(body.name, 120);
  const email = cleanText(body.email, 160);
  const phone = cleanText(body.phone, 40);
  const area = cleanText(body.area, 120);
  const serviceRaw = cleanText(body.service, 60);
  const message = cleanText(body.message, 2000);

  if (name.length < 2) {
    return res.status(400).json({ error: 'Please enter your full name.' });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (phone && phone.replace(/[^\d+]/g, '').length < 7) {
    return res.status(400).json({ error: 'Please enter a valid phone or WhatsApp number.' });
  }
  if (message.length < 10) {
    return res.status(400).json({ error: 'Please share a brief description of your project (at least 10 characters).' });
  }

  const service = VALID_SERVICES.has(serviceRaw) ? serviceRaw : 'General Inquiry';
  const reference = 'RE-' + crypto.randomBytes(3).toString('hex').toUpperCase();

  inquiries.push({
    reference,
    name,
    email,
    phone,
    area,
    service,
    message,
    submittedAt: new Date().toISOString()
  });
  if (inquiries.length > MAX_INQUIRIES) {
    inquiries.shift();
  }

  console.log(`[inquiry ${reference}] ${service} request from ${name}`);

  return res.status(201).json({
    ok: true,
    reference,
    service,
    message: 'Thanks, ' + name + '! Your quote request has been received. We aim to respond within 1 business day.'
  });
});

app.use(express.static(STATIC_DIR, {
  dotfiles: 'ignore',
  extensions: ['html'],
  index: 'index.html',
  maxAge: '1h',
  etag: false,
  lastModified: false,
  setHeaders: (res, filePath) => {
    if (/\.(html|css|js)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
    }
  }
}));

app.use((req, res) => {
  if (req.method === 'GET' && !path.extname(req.path)) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    return res.sendFile(path.join(STATIC_DIR, 'index.html'));
  }
  return res.status(404).send('Not found');
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
