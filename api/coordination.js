/**
 * Patient Coordination API Handler: /api/coordination
 * Multi-provider patient coordination lead dispatcher
 * Supports:
 * 1. GoDaddy Node.js Hosting platform email gateway (when CONTACT_FORM_RECIPIENT_EMAIL is set)
 * 2. Web3Forms over HTTPS (443)
 * 3. Resend over HTTPS (443) (when RESEND_API_KEY is set)
 * 4. FormSubmit over HTTPS (443) with strict timeout fallback
 */

import { sendEmail } from '../server/email.js';

const MAX_DOCUMENT_BYTES = 2 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);
const ALLOWED_ORIGIN_PATTERNS = [
  /^https:\/\/(www\.)?aapka\.co\.in$/i,
  /^https:\/\/([a-z0-9-]+\.)+airoapp\.ai$/i,
  /^https:\/\/([a-z0-9-]+\.)+vercel\.app$/i,
  /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/i,
];

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 12;
const rateLimitStore = new Map();

function stripControlChars(input, preserveNewlines) {
  let out = '';
  for (const ch of String(input ?? '')) {
    const code = ch.charCodeAt(0);
    if (preserveNewlines && (code === 10 || code === 9)) {
      out += ch;
    } else if (code === 13 || code === 10) {
      out += preserveNewlines ? '' : ' ';
    } else if (code >= 32 && code !== 127) {
      out += ch;
    }
  }
  return out;
}

function sanitizeSingleLine(value, maxLen = 160) {
  return stripControlChars(value, false)
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function sanitizeMultiline(value, maxLen = 2000) {
  return stripControlChars(value, true)
    .trim()
    .slice(0, maxLen);
}

function getClientIp(req) {
  const xff = req.headers?.['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip) {
  const now = Date.now();
  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (now >= entry.resetAt) rateLimitStore.delete(key);
    }
  }
  const current = rateLimitStore.get(ip);
  if (!current || now >= current.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)) };
  }
  current.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function validateAndDecodeAttachment(rawAttachment) {
  if (!rawAttachment) return { attachment: undefined };
  if (
    typeof rawAttachment !== 'object' ||
    typeof rawAttachment.filename !== 'string' ||
    typeof rawAttachment.base64Content !== 'string'
  ) {
    return { error: 'Invalid document attachment payload.' };
  }

  const safeFilename = (rawAttachment.filename.split(/[/\\]/).pop() || '')
    .replace(/[^a-zA-Z0-9._ -]/g, '_')
    .trim()
    .slice(0, 120);
  const lowerName = safeFilename.toLowerCase();
  if (!safeFilename || !/\.(pdf|jpe?g|png|webp)$/.test(lowerName)) {
    return { error: 'Unsupported document extension. Allowed: PDF, JPG, PNG, WEBP.' };
  }

  const contentType = sanitizeSingleLine(rawAttachment.contentType, 80).toLowerCase();
  if (contentType && !ALLOWED_MIME_TYPES.has(contentType)) {
    return { error: 'Unsupported document MIME type.' };
  }

  const cleanBase64 = rawAttachment.base64Content.replace(/\s+/g, '');
  if (!cleanBase64 || !/^[A-Za-z0-9+/=]+$/.test(cleanBase64)) {
    return { error: 'Malformed base64 document payload.' };
  }

  const buffer = Buffer.from(cleanBase64, 'base64');
  if (buffer.length === 0 || buffer.length > MAX_DOCUMENT_BYTES) {
    return { error: 'Uploaded document must be between 1 byte and 2 MB.' };
  }

  const isPdf = buffer.length >= 5 && buffer.subarray(0, 4).toString('ascii') === '%PDF';
  const isJpeg = buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  const isPng =
    buffer.length >= 4 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47;
  const isWebp =
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP';

  const signatureMatches =
    (lowerName.endsWith('.pdf') && isPdf) ||
    (/\.(jpe?g)$/.test(lowerName) && isJpeg) ||
    (lowerName.endsWith('.png') && isPng) ||
    (lowerName.endsWith('.webp') && isWebp);

  if (!signatureMatches) {
    return { error: 'Uploaded file signature does not match declared file type.' };
  }

  return {
    attachment: {
      filename: safeFilename,
      content: buffer,
      contentType: contentType || (lowerName.endsWith('.pdf') ? 'application/pdf' : 'image/jpeg'),
    },
  };
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function generateHtmlEmail(fields) {
  const patientName = escapeHtml(fields["Patient / Guardian Name"] || "Patient");
  const rawPhone = fields["Contact Telephone"] || "Not provided";
  const city = escapeHtml(fields["City / District / Region"] || "Not provided");
  const pathway = escapeHtml(fields["Required Care Pathway"] || "Clinical Coordination");
  const speciality = escapeHtml(fields["Selected Speciality"] || "");
  const subSpeciality = escapeHtml(fields["Selected Subspeciality"] || "");
  const notes = escapeHtml(fields["Patient Notes / Details"] || "");
  const uploadedDocName = escapeHtml(fields["Uploaded Document / Report"] || "");
  const timeIST = escapeHtml(fields["Request Time (IST)"] || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }));

  const cleanPhone = String(rawPhone).replace(/[^0-9+]/g, '').slice(0, 20);
  const digitsOnly = String(rawPhone).replace(/[^0-9]/g, '').slice(0, 15);
  const waNumber = digitsOnly.length === 10 ? `91${digitsOnly}` : digitsOnly;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
    .card { max-width: 620px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
    .header { background: #0f766e; color: #ffffff; padding: 24px 32px; }
    .badge { display: inline-block; background: rgba(255,255,255,0.2); padding: 4px 10px; border-radius: 9999px; font-size: 11px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 8px; }
    .title { font-size: 20px; font-weight: 700; margin: 0; }
    .body { padding: 32px; }
    .alert-box { background: #fef2f2; border: 1px solid #fecaca; border-radius: 12px; padding: 16px; margin-bottom: 24px; color: #991b1b; font-size: 13px; line-height: 1.5; }
    .table { width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px; }
    .table td { padding: 12px 14px; border-bottom: 1px solid #f1f5f9; vertical-align: top; }
    .table td.label { font-weight: 600; color: #64748b; width: 38%; }
    .table td.value { font-weight: 600; color: #0f172a; }
    .summary-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin-bottom: 24px; font-size: 13px; line-height: 1.6; color: #334155; }
    .actions { display: flex; gap: 12px; margin-bottom: 24px; }
    .btn { display: inline-block; padding: 12px 20px; border-radius: 10px; font-size: 13px; font-weight: 600; text-decoration: none; text-align: center; }
    .btn-call { background: #0f766e; color: #ffffff !important; }
    .btn-wa { background: #16a34a; color: #ffffff !important; }
    .footer { padding: 20px 32px; background: #f8fafc; border-top: 1px solid #f1f5f9; font-size: 11px; color: #94a3b8; text-align: center; line-height: 1.5; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <span class="badge">Immediate Care Coordination Protocol</span>
      <h1 class="title">New Patient Care Requirement</h1>
      <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.9;">Aapka Health Hub — Swasthya-Mitra Dispatch Desk</p>
    </div>

    <div class="body">
      <div class="alert-box">
        <strong>⚠️ 15-Minute Response Protocol Active:</strong> Please assign a Swasthya-Mitra coordinator to contact the patient immediately to assess bed staging, hospital empanelment, and care navigation.
      </div>

      <table class="table">
        <tr>
          <td class="label">Patient / Guardian:</td>
          <td class="value">${patientName}</td>
        </tr>
        <tr>
          <td class="label">Contact Telephone:</td>
          <td class="value"><a href="tel:${cleanPhone}" style="color: #0f766e; text-decoration: none;">${cleanPhone}</a></td>
        </tr>
        <tr>
          <td class="label">Care Pathway:</td>
          <td class="value">${pathway}</td>
        </tr>
        ${speciality ? `
        <tr>
          <td class="label">Selected Speciality:</td>
          <td class="value" style="color: #0369a1;">${speciality}</td>
        </tr>` : ''}
        ${subSpeciality ? `
        <tr>
          <td class="label">Subspeciality / Procedure:</td>
          <td class="value" style="color: #0f766e;">${subSpeciality}</td>
        </tr>` : ''}
        <tr>
          <td class="label">City / District / Village:</td>
          <td class="value">${city}</td>
        </tr>
        ${uploadedDocName ? `
        <tr>
          <td class="label">Uploaded Document:</td>
          <td class="value" style="font-weight: 500;">${uploadedDocName}</td>
        </tr>` : ''}
        ${notes ? `
        <tr>
          <td class="label">Clinical Notes:</td>
          <td class="value" style="font-weight: 400;">${notes}</td>
        </tr>` : ''}
        <tr>
          <td class="label">Submission Timestamp:</td>
          <td class="value" style="font-weight: 400; color: #64748b;">${timeIST}</td>
        </tr>
      </table>

      <div class="summary-box">
        <strong style="color: #0f172a;">Executive Dispatch Brief:</strong><br>
        Patient <strong>${patientName}</strong> in <strong>${city}</strong> requires coordination for <strong>${pathway}</strong>${speciality ? ` under clicked speciality <strong>${speciality}</strong>${subSpeciality ? ` (${subSpeciality})` : ''}` : ''}. An authorized clinical coordinator should contact <strong>${cleanPhone}</strong> promptly to facilitate care.
      </div>

      <div class="actions">
        <a href="tel:${cleanPhone}" class="btn btn-call">📞 Call Patient Now</a>
        <a href="https://wa.me/${waNumber}" class="btn btn-wa">💬 Open WhatsApp Chat</a>
      </div>
    </div>

    <div class="footer">
      Sent to logistics.aapka@gmail.com • Aapka Healthcare Platform (aapka.co.in)<br>
      Confidentiality protected under the Digital Personal Data Protection (DPDP) Act 2023 & HIPAA Vault.
    </div>
  </div>
</body>
</html>
  `.trim();
}

export default async function handler(req, res) {
  const origin = req.headers?.origin;
  const host = sanitizeSingleLine(req.headers?.host || '', 120).toLowerCase();
  let originMatchesHost = false;
  if (typeof origin === 'string' && host) {
    try {
      originMatchesHost = new URL(origin).host.toLowerCase() === host;
    } catch {
      originMatchesHost = false;
    }
  }
  const isOriginAllowed =
    !origin ||
    originMatchesHost ||
    ALLOWED_ORIGIN_PATTERNS.some((pattern) => pattern.test(origin));

  if (typeof origin === 'string' && isOriginAllowed) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'OPTIONS,POST');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Accept, Content-Type, X-Requested-With'
  );

  if (req.method === 'OPTIONS') {
    return isOriginAllowed ? res.status(200).end() : res.status(403).end();
  }

  if (!isOriginAllowed) {
    return res.status(403).json({ success: false, message: 'Origin not allowed.' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const rateLimit = checkRateLimit(getClientIp(req));
  if (!rateLimit.allowed) {
    res.setHeader('Retry-After', String(rateLimit.retryAfterSec));
    return res.status(429).json({
      success: false,
      message: 'Too many requests. Please try again shortly or call +91 8860880044.',
    });
  }

  const rawPayload = req.body;
  if (!rawPayload || typeof rawPayload !== 'object' || Array.isArray(rawPayload)) {
    return res.status(400).json({ success: false, message: 'Invalid request body.' });
  }

  const patientName = sanitizeSingleLine(rawPayload["Patient / Guardian Name"] || rawPayload.name, 120);
  const rawPhone = sanitizeSingleLine(rawPayload["Contact Telephone"] || rawPayload.phone, 25);
  const digitsOnly = rawPhone.replace(/[^0-9]/g, '');

  if (!patientName || digitsOnly.length < 10 || digitsOnly.length > 15) {
    return res.status(400).json({
      success: false,
      message: 'Valid patient name and 10-digit contact number are required.',
    });
  }

  const attachmentResult = validateAndDecodeAttachment(rawPayload._attachment);
  if (attachmentResult.error) {
    return res.status(400).json({ success: false, message: attachmentResult.error });
  }

  const cleanPhone = rawPhone.replace(/[^0-9+]/g, '').slice(0, 20);
  const waNumber = digitsOnly.length === 10 ? `91${digitsOnly}` : digitsOnly;
  const city = sanitizeSingleLine(rawPayload["City / District / Region"] || rawPayload.city, 150) || 'Not provided';
  const pathway = sanitizeSingleLine(rawPayload["Required Care Pathway"] || rawPayload.service, 150) || 'Clinical Coordination';
  const speciality = sanitizeSingleLine(rawPayload["Selected Speciality"] || rawPayload.speciality, 150);
  const subSpeciality = sanitizeSingleLine(rawPayload["Selected Subspeciality"] || rawPayload.subSpeciality, 150);
  const notes = sanitizeMultiline(rawPayload["Patient Notes / Details"] || rawPayload.notes, 2000);
  const uploadedDocName = attachmentResult.attachment
    ? `${attachmentResult.attachment.filename} (${Math.max(1, Math.round(attachmentResult.attachment.content.length / 1024))} KB)`
    : sanitizeSingleLine(rawPayload["Uploaded Document / Report"], 140);
  const timeIST =
    sanitizeSingleLine(rawPayload["Request Time (IST)"], 80) ||
    new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const sourcePlatform = sanitizeSingleLine(rawPayload["Source Platform"] || rawPayload.source, 160) || 'Aapka Health Platform';
  const brief = sanitizeMultiline(rawPayload["Clinical Dispatch Brief"], 3000);

  const sanitizedFields = {
    ...(speciality ? { "Selected Speciality": speciality } : {}),
    ...(subSpeciality ? { "Selected Subspeciality": subSpeciality } : {}),
    "Patient / Guardian Name": patientName,
    "Contact Telephone": cleanPhone,
    "City / District / Region": city,
    "Required Care Pathway": pathway,
    ...(uploadedDocName ? { "Uploaded Document / Report": uploadedDocName } : {}),
    ...(notes ? { "Patient Notes / Details": notes } : {}),
    ...(brief ? { "Clinical Dispatch Brief": brief } : {}),
    "Quick Call Patient": `tel:${cleanPhone}`,
    "Quick WhatsApp Patient": waNumber ? `https://wa.me/${waNumber}` : 'N/A',
    "Request Time (IST)": timeIST,
    "Privacy & Compliance": "DPDP Act 2023 & HIPAA Healthcare Vault Compliant",
    "Source Platform": sourcePlatform,
  };

  const targetEmail = 'logistics.aapka@gmail.com';
  const htmlContent = generateHtmlEmail(sanitizedFields);
  const specLabel = speciality ? (subSpeciality ? `${speciality} — ${subSpeciality}` : speciality) : '';
  const defaultSubject = specLabel
    ? `[Aapka Speciality Inquiry: ${specLabel}] ${patientName} (${city})`
    : `[Aapka Care Request] ${pathway} — ${patientName} (${city})`;
  const subjectLine = sanitizeSingleLine(rawPayload._subject || defaultSubject, 180) || defaultSubject;

  const emailAttachments = attachmentResult.attachment ? [attachmentResult.attachment] : undefined;

  // 1. GoDaddy Node.js Hosting platform email gateway (when CONTACT_FORM_RECIPIENT_EMAIL is set)
  const recipientEmail = process.env.CONTACT_FORM_RECIPIENT_EMAIL;
  if (recipientEmail) {
    try {
      await sendEmail({
        to: recipientEmail,
        subject: subjectLine,
        text: brief || `${patientName} (${cleanPhone}) — ${pathway}${speciality ? ` / ${speciality}` : ''} — ${city}`,
        html: htmlContent,
        ...(emailAttachments ? { attachments: emailAttachments } : {})
      });

      return res.status(200).json({ success: true, provider: 'platform-gateway', message: 'Request dispatched successfully' });
    } catch (gwErr) {
      console.error('Platform email gateway unavailable, falling back:', gwErr);
    }
  }

  // 2. Web3Forms (if access key configured)
  const web3Key = process.env.WEB3FORMS_KEY || process.env.VITE_WEB3FORMS_KEY || "6721ff9b-dd8f-415c-aa20-a4650555cf87";
  if (web3Key) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          ...sanitizedFields,
          access_key: web3Key,
          from_name: 'Aapka Clinical Care Desk',
          subject: subjectLine
        })
      });
      clearTimeout(timeout);
      const w3Data = await w3Res.json();
      if (w3Data.success) {
        return res.status(200).json({ success: true, provider: 'web3forms', message: 'Request dispatched successfully' });
      }
    } catch (w3Err) {
      console.warn('Web3Forms delivery failed:', w3Err);
    }
  }

  // 3. Resend (if RESEND_API_KEY is configured)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Authorization': `Bearer ${resendKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'Aapka Care Desk <onboarding@resend.dev>',
          to: [targetEmail],
          subject: subjectLine,
          html: htmlContent
        })
      });
      clearTimeout(timeout);
      if (resendRes.ok) {
        return res.status(200).json({ success: true, provider: 'resend', message: 'Request dispatched successfully' });
      }
    } catch (resendErr) {
      console.warn('Resend delivery failed:', resendErr);
    }
  }

  // 4. FormSubmit with strict 5-second timeout (so it never hangs if formsubmit is down)
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const fsRes = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Origin': 'https://aapka.co.in',
        'Referer': 'https://aapka.co.in/'
      },
      body: JSON.stringify({
        _subject: subjectLine,
        ...sanitizedFields
      })
    });
    clearTimeout(timeout);
    if (fsRes.ok) {
      return res.status(200).json({ success: true, provider: 'formsubmit', message: 'Request dispatched successfully' });
    }
  } catch (fsErr) {
    console.warn('FormSubmit timed out or failed:', fsErr && fsErr.message);
  }

  // If all external services are unreachable or unconfigured:
  // Return a graceful response instructing the frontend to use the direct WhatsApp/Email client dispatch
  return res.status(200).json({
    success: true,
    provider: 'client_fallback',
    message: 'Lead received for client-side dispatch fallback.'
  });
}
