// Builds the GitHub Pages download site and version.json for G Kost (Tenant Android APK).
import fs from 'node:fs';
import path from 'node:path';

const env = (k, d = '') => process.env[k] || d;
const VERSION = env('VERSION', '1.0.0');
const BUILD = env('BUILD', '1');
const TAG = env('TAG', `v${VERSION}-build${BUILD}`);
const REPO = env('REPO', 'swlgnt/gkos-app');
const [OWNER, NAME] = REPO.split('/');
const PAGES = `https://${OWNER}.github.io/${NAME}`;
const DL = `https://github.com/${REPO}/releases/download/${TAG}`;
const APK_URL = `${DL}/GKost.apk`;
const APK_SIZE = Number(env('APK_SIZE', '0'));
const NOW = new Date().toISOString();

const esc = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

let notesJson = {};
try {
  if (fs.existsSync('release-notes.json')) {
    notesJson = JSON.parse(fs.readFileSync('release-notes.json', 'utf8')) || {};
  }
} catch {
  notesJson = {};
}
const notesHeadline = typeof notesJson.headline === 'string' ? notesJson.headline.trim() : '';
const notesItems = Array.isArray(notesJson.items)
  ? notesJson.items.map((x) => String(x || '').trim()).filter(Boolean)
  : [];

const out = 'site';
fs.mkdirSync(out, { recursive: true });
fs.copyFileSync('assets/icon.png', path.join(out, 'icon.png'));

fs.writeFileSync(
  path.join(out, 'version.json'),
  JSON.stringify(
    {
      version: VERSION,
      build: Number(BUILD),
      date: NOW,
      headline: notesHeadline,
      items: notesItems,
      apkUrl: APK_URL,
      pageUrl: `${PAGES}/`,
    },
    null,
    2
  )
);

const mb = (n) => (n ? `${(n / 1048576).toFixed(1)} MB` : '');
const date = new Date().toLocaleDateString('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Jakarta',
});

const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>G Kost · Unduh Aplikasi Penghuni</title>
<link rel="icon" href="icon.png">
<style>
  :root{--g:#0D4A38;--bg:#F4F1EA;--ink:#16231E;--mut:#5B6B63;--line:#DCE2DC}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  main{max-width:620px;margin:0 auto;padding:28px 18px 48px}
  header{display:flex;gap:14px;align-items:center;margin-bottom:22px}
  header img{width:64px;height:64px;border-radius:16px}
  h1{font-size:24px;margin:0}
  .sub{color:var(--mut);margin:2px 0 0;font-size:14px}
  .card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px;margin:14px 0}
  h2{font-size:18px;margin:0 0 6px}
  .btn{display:block;text-align:center;text-decoration:none;font-weight:700;border-radius:12px;padding:14px 16px;margin:10px 0}
  .pri{background:var(--g);color:#fff}
  .sec{background:#fff;color:var(--ink);border:1px solid var(--line)}
  ol,ul{padding-left:20px;margin:8px 0}
  li{margin:4px 0}
  .mut{color:var(--mut);font-size:13px}
  .tag{display:inline-block;background:#DCEBE4;color:var(--g);border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700}
</style>
</head>
<body>
<main>
  <header>
    <img src="icon.png" alt="">
    <div>
      <h1>G Kost (Aplikasi Penghuni)</h1>
      <p class="sub">Griya Kost Putri Tulungagung · versi ${esc(VERSION)} (build ${esc(BUILD)}) · ${date}</p>
    </div>
  </header>

  <div class="card">
    <span class="tag">Pembaruan</span>
    <h2>Yang baru di versi ${esc(VERSION)}</h2>
    ${notesHeadline ? `<p style="margin:6px 0 8px;font-weight:700">${esc(notesHeadline)}</p>` : ''}
    ${notesItems.length ? `<ul>${notesItems.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>` : ''}
  </div>

  <div class="card">
    <span class="tag">Android</span>
    <h2>Pasang di Android</h2>
    <a class="btn pri" href="${APK_URL}">Unduh GKost.apk ${mb(APK_SIZE) ? `(${mb(APK_SIZE)})` : ''}</a>
    <ol>
      <li>Ketuk tombol di atas untuk mengunduh <b>GKost.apk</b>.</li>
      <li>Buka file yang terunduh. Bila diminta, izinkan <b>Pasang aplikasi tidak dikenal</b> untuk browser atau File Manager.</li>
      <li>Buka aplikasi <b>G Kost</b>. Untuk cek tagihan dan kuitansi PDF, ketuk menu <b>Kamar saya</b> dan verifikasi OTP cukup 1 kali saja.</li>
    </ol>
  </div>

  <div class="card">
    <span class="tag">iPhone / Web Cepat</span>
    <h2>Pengguna iPhone (Safari)</h2>
    <a class="btn sec" href="https://griyakos.vercel.app/">Buka Portal Web griyakos.vercel.app</a>
    <ol>
      <li>Buka tautan di atas lewat <b>Safari</b>.</li>
      <li>Ketuk tombol <b>Bagikan (Share)</b> di bagian bawah layar.</li>
      <li>Pilih <b>Tambahkan ke Layar Utama (Add to Home Screen)</b> agar tampil penuh seperti aplikasi.</li>
    </ol>
  </div>

  <p class="mut">Semua rilis: <a href="https://github.com/${REPO}/releases">Releases</a></p>
</main>
</body>
</html>
`;

fs.writeFileSync(path.join(out, 'index.html'), html);
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log(`site built for ${TAG}: ${PAGES}`);
