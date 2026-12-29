// Génère public/og-image.png (1200x630) avec Chrome ou Edge sans interface.
// Lancer : node scripts/og-image.mjs   (CHROME=<chemin> si le navigateur est ailleurs)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
// En data URI : Chrome refuse un masque CSS chargé en file://
const data = (file, type) =>
  `data:image/${type};base64,${readFileSync(join(root, 'src/assets', file)).toString('base64')}`;
const mask = data('landing-mask.png', 'png');

const html = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;700&display=block">
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #080808; color: #F5F5F5;
         font-family: 'Space Grotesk', sans-serif; -webkit-font-smoothing: antialiased; }
  div, img, span { position: absolute; white-space: nowrap; }
  .fill { inset: 0; }
  img { top: 0; left: 50%; height: 630px; transform: translateX(-50%); }
  .shade { background:
    linear-gradient(to bottom, rgba(8,8,8,.55), rgba(8,8,8,0) 22%),
    linear-gradient(to top, #080808, rgba(8,8,8,.88) 16%, rgba(8,8,8,0) 46%),
    linear-gradient(to right, #080808, rgba(8,8,8,0) 16%, rgba(8,8,8,0) 84%, #080808),
    linear-gradient(rgba(8,8,8,.18), rgba(8,8,8,.18)); }
  .dots { background: radial-gradient(circle, rgba(255,255,255,.09) 1px, transparent 1.4px) 0 0 / 24px 24px; }
  .rule { top: 0; bottom: 0; border-left: 1px dashed rgba(255,255,255,.16); }
  .solid, .outline { inset: 0; -webkit-mask: url(${mask}) 50% 0 / auto 630px no-repeat; }
  .solid { -webkit-mask: url(${mask}) 50% 0 / auto 630px no-repeat, linear-gradient(#000 0 0);
           -webkit-mask-composite: xor; }
  .name { left: 50%; top: 254px; transform: translateX(-50%); font-weight: 700; font-size: 200px;
          line-height: 182px; letter-spacing: -.045em; }
  .outline .name { color: transparent; -webkit-text-stroke: 2px #F5F5F5; }
  .part { font-weight: 700; font-size: 20px; letter-spacing: .32em; line-height: 24px; }
  .mono { font-family: 'JetBrains Mono', monospace; font-size: 16px; letter-spacing: .12em; line-height: 20px; color: #BDBDBD; }
</style>
<img src="${data('landing.webp', 'webp')}">
<div class="fill shade"></div>
<div class="fill dots"></div>
<div class="rule" style="left:48px"></div>
<div class="rule" style="left:1151px"></div>
<div style="left:72px;top:54px;width:28px;height:1px;background:#BDBDBD"></div>
<span class="mono" style="left:112px;top:44px">PORTFOLIO</span>
<span class="mono" style="right:72px;top:44px">nagoloum.dev</span>
<span class="part" style="left:114px;top:232px">DANIEL</span>
<div class="solid"><span class="name">NAGOLOUM</span></div>
<div class="outline"><span class="name">NAGOLOUM</span></div>
<span class="part" style="right:110px;top:437px">TALLA</span>
<span style="left:72px;top:548px;font-size:26px;font-weight:500">Développeur Full-Stack + IA</span>
<span class="mono" style="right:72px;top:538px;padding:12px 20px;background:#F5F5F5;color:#080808;font-weight:500">ALTERNANCE 24 MOIS · DISPONIBLE MAINTENANT</span>`;

const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const tmp = mkdtempSync(join(tmpdir(), 'og-'));
try {
  writeFileSync(join(tmp, 'og.html'), html);
  execFileSync(chrome, [
    '--headless=new', '--hide-scrollbars', '--force-color-profile=srgb', '--force-device-scale-factor=1',
    `--user-data-dir=${join(tmp, 'profile')}`, '--window-size=1200,630', '--virtual-time-budget=10000',
    `--screenshot=${join(root, 'public/og-image.png')}`, pathToFileURL(join(tmp, 'og.html')).href,
  ], { stdio: 'ignore' });
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
console.log('public/og-image.png généré');
