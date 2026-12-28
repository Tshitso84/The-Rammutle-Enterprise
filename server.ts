import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const IS_PROD = process.env.NODE_ENV === 'production';
const DIST_DIR = path.join(__dirname, 'dist');

const BLOCKED_FILES = new Set([
  '/server.ts',
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/metadata.json',
  '/tsconfig.json',
  '/vite.config.ts',
  '/eslint.config.js'
]);

const LEGACY_HTML_REDIRECTS: Record<string, string> = {
  '/index.html': '/',
  '/services.html': '/services',
  '/projects.html': '/projects',
  '/team.html': '/team',
  '/contact.html': '/contact'
};

const VALID_SERVICES = new Set([
  'Building',
  'Painting',
  'Remodeling & Repairs',
  'Renovations',
  'General Inquiry'
]);

interface InquiryRecord {
  reference: string;
  name: string;
  email: string;
  phone: string;
  area: string;
  service: string;
  message: string;
  submittedAt: string;
}

const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 8;
const rateBuckets = new Map<string, number[]>();
const MAX_INQUIRIES = 500;
const inquiries: InquiryRecord[] = [];

app.use(express.json({ limit: '32kb' }));

app.use((req: Request, res: Response, next: NextFunction) => {
  const normalizedPath = req.path.toLowerCase();
  if (BLOCKED_FILES.has(normalizedPath)) {
    return res.status(404).send('Not found');
  }
  const redirectTarget = LEGACY_HTML_REDIRECTS[normalizedPath];
  if (redirectTarget) {
    const queryIdx = req.originalUrl.indexOf('?');
    const query = queryIdx >= 0 ? req.originalUrl.slice(queryIdx) : '';
    return res.redirect(301, redirectTarget + query);
  }
  return next();
});

function isRateLimited(ip: string): boolean {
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
    if (oldestKey !== undefined) {
      rateBuckets.delete(oldestKey);
    }
  }
  return false;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

app.post('/api/contact', (req: Request, res: Response) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a few minutes or message us directly on WhatsApp.'
    });
  }

  const body: Record<string, unknown> =
    req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};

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
    return res.status(400).json({
      error: 'Please share a brief description of your project (at least 10 characters).'
    });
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
    message: `Thanks, ${name}! Your quote request has been received. We aim to respond within 1 business day.`
  });
});

const DEFAULT_PUBLIC_BASE = 'https://tshitso84.github.io/The-Rammutle-Enterprise';

function resolvePublicBaseUrl(req: Request): string {
  const configured = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configured) return configured;

  const rawProto = req.headers['x-forwarded-proto'];
  const proto = (Array.isArray(rawProto) ? rawProto[0] : rawProto || req.protocol || 'https')
    .split(',')[0]
    .trim();
  const rawHost = req.headers['x-forwarded-host'] || req.get('host');
  const host = (Array.isArray(rawHost) ? rawHost[0] : rawHost || '').split(',')[0].trim();
  if (!host) return DEFAULT_PUBLIC_BASE;
  return `${proto}://${host}`;
}

function injectSocialOrigin(html: string, req: Request): string {
  const baseUrl = resolvePublicBaseUrl(req);
  return html.replaceAll(DEFAULT_PUBLIC_BASE, baseUrl);
}

async function startServer() {
  if (!IS_PROD) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: {
        middlewareMode: true,
        hmr: false
      },
      appType: 'custom'
    });
    app.use(vite.middlewares);

    app.use(async (req: Request, res: Response, next: NextFunction) => {
      if (req.method !== 'GET' || path.extname(req.path)) {
        return next();
      }
      try {
        const rawTemplate = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
        const html = injectSocialOrigin(transformed, req);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    app.use(express.static(DIST_DIR, {
      index: false,
      maxAge: '1h'
    }));
    app.use((req: Request, res: Response) => {
      if (req.method === 'GET' && !path.extname(req.path)) {
        const indexPath = path.join(DIST_DIR, 'index.html');
        if (fs.existsSync(indexPath)) {
          const rawHtml = fs.readFileSync(indexPath, 'utf-8');
          const html = injectSocialOrigin(rawHtml, req);
          res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
          return res.status(200).set({ 'Content-Type': 'text/html' }).send(html);
        }
      }
      return res.status(404).send('Not found');
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
