#!/usr/bin/env node
/**
 * Automated GoDaddy Node.js Hosting Deploy & Publish Script
 *
 * Syncs source from GitHub `main` (or clean archive fallback) into GoDaddy PREVIEW,
 * waits for build & health checks to complete, and promotes & publishes live to
 * the connected production custom domain.
 *
 * Authentication (picked up automatically by `gddy`):
 *   - CI / Automated: set `GDDY_PAT` (or `GDDY_PAT_PROD`) environment variable
 *   - Local terminal: run `gddy auth login` once or `gddy pat add --env prod`
 */

import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const ENV_NAME = process.env.GODADDY_ENV || 'prod';
const POLL_INTERVAL_MS = 5000;
const MAX_WAIT_MS = 10 * 60 * 1000;

function resolveGddyBinary() {
  if (process.env.GDDY_BIN && fs.existsSync(process.env.GDDY_BIN)) {
    return process.env.GDDY_BIN;
  }

  const candidates = [];
  if (process.platform === 'win32') {
    const localAppData = process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
    candidates.push(path.join(localAppData, 'Programs', 'gddy', 'gddy.exe'));
    return candidates.find((p) => fs.existsSync(p)) || 'gddy';
  }

  candidates.push(path.join(os.homedir(), '.local', 'bin', 'gddy'));
  candidates.push('/usr/local/bin/gddy');
  return candidates.find((p) => fs.existsSync(p)) || 'gddy';
}

const GDDY_BIN = resolveGddyBinary();

async function runGddy(args) {
  const fullArgs = [...args, '--env', ENV_NAME, '--json'];
  try {
    const { stdout, stderr } = await execFileAsync(GDDY_BIN, fullArgs, {
      env: process.env,
      maxBuffer: 10 * 1024 * 1024,
    });
    const text = stdout.trim();
    if (!text) return {};
    try {
      return JSON.parse(text);
    } catch {
      return { raw: text, stderr: stderr?.trim() };
    }
  } catch (err) {
    const stdout = err.stdout?.toString().trim() || '';
    const stderr = err.stderr?.toString().trim() || '';
    let parsed;
    try {
      parsed = JSON.parse(stdout || stderr);
    } catch {
      parsed = null;
    }
    const detail = parsed?.error?.message || parsed?.message || stderr || stdout || err.message;
    throw new Error(`gddy ${args.join(' ')} failed: ${detail}`);
  }
}

function normalizeRepoSlug(rawRepo) {
  if (!rawRepo) return 'aapkatech/Aapka';
  const cleaned = String(rawRepo).trim();
  const urlMatch = cleaned.match(/github\.com[:/]([^/]+\/[^/.]+?)(?:\.git)?\/?$/i);
  if (urlMatch) return urlMatch[1];
  if (/^[^/\s]+\/[^/\s]+$/.test(cleaned)) return cleaned.replace(/\.git$/i, '');
  return 'aapkatech/Aapka';
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function verifyAuth() {
  if (process.env.GDDY_PAT || process.env.GDDY_PAT_PROD) {
    console.log('✓ Using GDDY_PAT token authentication.');
    return;
  }

  let envEntry = null;
  try {
    const { stdout } = await execFileAsync(GDDY_BIN, ['auth', 'status', '--json'], { env: process.env });
    const parsed = JSON.parse(stdout.trim() || '{}');
    const entries = Array.isArray(parsed?.data) ? parsed.data : [];
    envEntry = entries.find((e) => e.env === ENV_NAME) || null;
  } catch {
    envEntry = null;
  }

  let hasStoredPat = false;
  try {
    const patRes = await execFileAsync(GDDY_BIN, ['pat', 'list', '--json'], { env: process.env });
    const patJson = JSON.parse(patRes.stdout.trim() || '{}');
    const patList = Array.isArray(patJson?.data) ? patJson.data : [];
    hasStoredPat = patList.some((p) => p.env === ENV_NAME);
  } catch {
    hasStoredPat = false;
  }

  if (hasStoredPat || (envEntry && envEntry.expired === false)) {
    console.log(`✓ Authenticated with GoDaddy CLI (${envEntry?.identity || 'stored PAT'}).`);
    return;
  }

  throw new Error(
    'GoDaddy CLI is not authenticated. Run `gddy auth login` once on this machine, or set GDDY_PAT in environment / GitHub Secrets.'
  );
}

async function resolveAppId() {
  if (process.env.GODADDY_APP_ID) {
    return process.env.GODADDY_APP_ID.trim();
  }

  const listRes = await runGddy(['hosting', 'app', 'list', '--app-type', 'NODEJS']);
  const apps = Array.isArray(listRes?.data) ? listRes.data : [];
  if (apps.length === 0) {
    throw new Error('No Node.js applications found on this GoDaddy account.');
  }

  const targetName = (process.env.GODADDY_APP_NAME || 'Aapka').toLowerCase();
  const exact = apps.find((a) => String(a.name || '').toLowerCase() === targetName);
  if (exact) return exact.id;

  const partial = apps.find((a) => String(a.name || '').toLowerCase().includes(targetName));
  if (partial) return partial.id;

  if (apps.length === 1) return apps[0].id;

  throw new Error(
    `Could not uniquely identify GoDaddy app matching "${targetName}". Available apps: ${apps
      .map((a) => `${a.name} (${a.id})`)
      .join(', ')}. Set GODADDY_APP_ID explicitly.`
  );
}

async function pollUntilComplete(label, fetchFn) {
  const deadline = Date.now() + MAX_WAIT_MS;
  let lastStatus = '';

  while (Date.now() < deadline) {
    const res = await fetchFn();
    const data = res?.data || res;
    const status = String(data?.status || '').toUpperCase();

    if (status !== lastStatus) {
      console.log(`  [${label}] status = ${status || 'UNKNOWN'}`);
      lastStatus = status;
    }

    if (status === 'COMPLETED' || status === 'SUCCEEDED' || status === 'SUCCESS') {
      return data;
    }

    if (status === 'FAILED' || status === 'ERROR' || status === 'CANCELLED') {
      const errDetail = data?.error ? JSON.stringify(data.error) : JSON.stringify(data);
      throw new Error(`${label} failed with status ${status}: ${errDetail}`);
    }

    await sleep(POLL_INTERVAL_MS);
  }

  throw new Error(`${label} timed out after ${Math.round(MAX_WAIT_MS / 1000)}s (last status: ${lastStatus}).`);
}

async function createCleanSourceZip(projectRoot) {
  const zipPath = path.join(os.tmpdir(), `aapka-deploy-${Date.now()}.zip`);
  if (process.platform === 'win32') {
    const stagingDir = path.join(os.tmpdir(), `aapka-staging-${Date.now()}`);
    fs.mkdirSync(stagingDir, { recursive: true });
    try {
      const psScript = [
        `$src = '${projectRoot.replace(/'/g, "''")}'`,
        `$dst = '${stagingDir.replace(/'/g, "''")}'`,
        `robocopy $src $dst /E /XD node_modules dist .git .env* /XF .env* /NFL /NDL /NJH /NJS | Out-Null`,
        `Compress-Archive -Path "$dst\\*" -DestinationPath '${zipPath.replace(/'/g, "''")}' -Force`,
      ].join('; ');
      await execFileAsync('powershell.exe', ['-NoProfile', '-Command', psScript]);
    } finally {
      fs.rmSync(stagingDir, { recursive: true, force: true });
    }
    return zipPath;
  }

  await execFileAsync('zip', [
    '-r',
    '-q',
    zipPath,
    '.',
    '-x',
    'node_modules/*',
    '.git/*',
    'dist/*',
    '.env*',
  ], { cwd: projectRoot });
  return zipPath;
}

async function main() {
  const previewOnly = process.argv.includes('--preview-only');
  console.log('=== GoDaddy Node.js Hosting Auto-Deploy ===');

  await verifyAuth();
  const appId = await resolveAppId();
  console.log(`→ Target App ID: ${appId}`);

  const appRes = await runGddy(['hosting', 'app', 'get', '--app-id', appId, '--fields', 'all']);
  const app = appRes?.data || {};
  console.log(`→ App Name: ${app.name || 'Aapka'} | Hosting: ${app.hostingProduct || 'N/A'} | Source: ${app.source || 'UNKNOWN'}`);

  const isGitHubLinked = String(app.source || '').toLowerCase().includes('github');
  let importResult;

  if (isGitHubLinked) {
    const repoSlug = normalizeRepoSlug(
      process.env.GODADDY_GITHUB_REPO ||
        process.env.GITHUB_REPOSITORY ||
        app.sourceDetails?.repo ||
        app.sourceDetails?.repository ||
        app.sourceDetails?.url
    );
    const branch = process.env.GODADDY_BRANCH || app.sourceDetails?.branch || 'main';
    console.log(`→ Triggering GoDaddy GitHub source import (${repoSlug} @ ${branch})...`);
    importResult = await runGddy([
      'hosting',
      'source',
      'github',
      '--app-id',
      appId,
      '--repo',
      repoSlug,
      '--branch',
      branch,
    ]);
  } else {
    console.log('→ App is not GitHub-linked; uploading clean project zip archive...');
    const zipPath = await createCleanSourceZip(process.cwd());
    try {
      importResult = await runGddy([
        'hosting',
        'source',
        'upload',
        '--app-id',
        appId,
        '--file',
        zipPath,
      ]);
    } finally {
      fs.rmSync(zipPath, { force: true });
    }
  }

  const importId = importResult?.data?.importId;
  if (!importId) {
    throw new Error(`Unexpected source import response: ${JSON.stringify(importResult)}`);
  }

  console.log(`→ Polling source import & preview build (importId=${importId})...`);
  try {
    await pollUntilComplete('preview-import', () =>
      runGddy(['hosting', 'source', 'status', '--app-id', appId, '--import-id', importId])
    );
  } catch (err) {
    try {
      const logs = await runGddy(['hosting', 'log', 'list', '--app-id', appId, '--variant', 'PREVIEW', '--limit', '25']);
      console.error('Recent PREVIEW logs:', JSON.stringify(logs, null, 2));
    } catch {
      // ignore log fetch error
    }
    throw err;
  }

  if (previewOnly) {
    console.log('✓ Preview updated (--preview-only specified, skipping live publish).');
    return;
  }

  console.log('→ Promoting & publishing live to production domain...');
  const publishRes = await runGddy(['hosting', 'deployment', 'publish', '--app-id', appId]);
  const deploymentId = publishRes?.data?.deploymentId;
  if (!deploymentId) {
    throw new Error(`Unexpected publish response: ${JSON.stringify(publishRes)}`);
  }

  console.log(`→ Polling live deployment (deploymentId=${deploymentId})...`);
  try {
    await pollUntilComplete('live-publish', () =>
      runGddy(['hosting', 'deployment', 'get', '--app-id', appId, '--deployment-id', deploymentId])
    );
  } catch (err) {
    try {
      const logs = await runGddy(['hosting', 'log', 'list', '--app-id', appId, '--variant', 'PUBLISH', '--limit', '25']);
      console.error('Recent PUBLISH logs:', JSON.stringify(logs, null, 2));
    } catch {
      // ignore log fetch error
    }
    throw err;
  }

  const updatedAppRes = await runGddy(['hosting', 'app', 'get', '--app-id', appId, '--fields', 'all']);
  const urls = updatedAppRes?.data?.urls || {};
  console.log('✓ GoDaddy live publish COMPLETED!');
  if (urls.preview) console.log(`  Preview URL : ${urls.preview}`);
  if (urls.publish) console.log(`  Live URL    : ${urls.publish}`);
}

main().catch((err) => {
  console.error(`ERROR: ${err.message}`);
  process.exit(1);
});
