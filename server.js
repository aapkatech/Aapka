import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import coordinationHandler from './api/coordination.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

const app = express();
const port = Number(process.env.PORT) || 3000;

app.disable('x-powered-by');
app.use(express.json({ limit: '5mb' }));

// Security headers matching vercel.json
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Redirects matching vercel.json
app.get('/home', (_req, res) => res.redirect(301, '/'));
app.get('/app', (_req, res) =>
  res.redirect(301, 'https://play.google.com/store/apps/details?id=com.kapp.smartgram&pli=1')
);
app.get('/download', (_req, res) =>
  res.redirect(301, 'https://play.google.com/store/apps/details?id=com.kapp.smartgram&pli=1')
);

// Readiness / health probe endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', buildPresent: fs.existsSync(indexHtmlPath) });
});

// Patient coordination API endpoint
app.all('/api/coordination', async (req, res) => {
  try {
    await coordinationHandler(req, res);
  } catch (err) {
    console.error('Coordination route error:', err);
    if (!res.headersSent) {
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }
});

// Static production assets compiled by `vite build`
app.use(
  express.static(distDir, {
    setHeaders(res, filePath) {
      if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (filePath.endsWith('index.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    },
  })
);

// SPA fallback for React Router routes (/services, /network, /team, /about, /contact, etc.)
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ success: false, message: 'Not Found' });
  }
  if (!fs.existsSync(indexHtmlPath)) {
    return res.status(503).send('Application build not found. Run npm run build first.');
  }
  res.setHeader('Cache-Control', 'no-cache');
  return res.sendFile(indexHtmlPath);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Aapka server listening on http://0.0.0.0:${port}`);
});
