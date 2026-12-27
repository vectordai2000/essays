/**
 * 重新生成分享卡片与主屏幕图标：
 *   npm run images
 * 修改站名、标语后可运行一次；public/og.png 也可以随时替换成自己的图片。
 */
import { mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(root, 'public');

const serif = "Songti SC, STSong, SimSun, Noto Serif SC, serif";
const sans = "Noto Sans SC, Microsoft YaHei, PingFang SC, sans-serif";
const hand = "KaiTi, STKaiti, Kaiti SC, serif";

const socialCard = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f8f3e9"/>
      <stop offset="0.58" stop-color="#f3ede2"/>
      <stop offset="1" stop-color="#ece3d4"/>
    </linearGradient>
    <radialGradient id="sun" cx="37%" cy="31%" r="75%">
      <stop offset="0" stop-color="#cd634a"/>
      <stop offset="0.5" stop-color="#b64730"/>
      <stop offset="1" stop-color="#9b3423"/>
    </radialGradient>
    <linearGradient id="note" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fdf9ef"/>
      <stop offset="0.7" stop-color="#f8f1e2"/>
      <stop offset="1" stop-color="#f1e7d4"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#b23b27" stop-opacity=".12"/>
      <stop offset="1" stop-color="#b23b27" stop-opacity="0"/>
    </radialGradient>
    <filter id="noteShadow" x="-30%" y="-30%" width="160%" height="170%">
      <feDropShadow dx="0" dy="26" stdDeviation="26" flood-color="#3d2813" flood-opacity=".28"/>
    </filter>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <ellipse cx="640" cy="60" rx="460" ry="310" fill="url(#glow)"/>
  <rect x="1" y="1" width="1198" height="628" fill="none" stroke="#1d1b17" stroke-opacity=".08"/>

  <!-- 右侧：朱日、淡墨大字与一张手记 -->
  <circle cx="986" cy="193" r="152" fill="url(#sun)"/>
  <text x="984" y="612" text-anchor="middle" font-family="${serif}" font-size="470" font-weight="700" fill="#1d1b17" opacity=".055">痕</text>
  <rect x="784" y="263" width="310" height="264" fill="none" stroke="#1d1b17" stroke-opacity=".24" stroke-width="1.5" transform="rotate(3 939 395)"/>

  <g filter="url(#noteShadow)">
    <rect x="764" y="218" width="300" height="262" fill="url(#note)" stroke="#cbbda6" stroke-width="1.5" transform="rotate(-4 914 349)"/>
  </g>
  <g transform="rotate(-4 914 349)">
    <rect x="864" y="199" width="102" height="30" fill="#cdbb9e" opacity=".72" transform="rotate(2 915 214)"/>
    <text x="794" y="270" font-family="${sans}" font-size="15" font-weight="500" letter-spacing="5" fill="#9b3524">此刻手记</text>
    <text x="794" y="342" font-family="${hand}" font-size="38" letter-spacing="3" fill="#262019">风过无声，</text>
    <text x="794" y="398" font-family="${hand}" font-size="38" letter-spacing="3" fill="#262019">落笔有痕。</text>
    <text x="794" y="459" font-family="${serif}" font-size="15" letter-spacing="4" fill="#88745b">二〇二六 · 冬</text>
    <rect x="1004" y="406" width="46" height="46" rx="4" fill="#ad3929"/>
    <rect x="1007.5" y="409.5" width="39" height="39" rx="2.5" fill="none" stroke="#fbf4e5" stroke-opacity=".42"/>
    <text x="1027" y="440" text-anchor="middle" font-family="${serif}" font-size="29" font-weight="700" fill="#fbf4e5">風</text>
  </g>

  <g stroke="#746b5d" stroke-width="1.3" fill="none" opacity=".45">
    <path d="M704 532C754 476 830 466 934 492"/>
    <path d="M736 564C788 522 852 512 934 524" opacity=".6"/>
  </g>

  <!-- 左侧：品牌与主标题 -->
  <g transform="translate(80 66)">
    <rect width="60" height="60" rx="6" fill="#ad3526"/>
    <rect x="4.5" y="4.5" width="51" height="51" rx="4" fill="none" stroke="#fbf4e5" stroke-opacity=".48" stroke-width="1.4"/>
    <text x="30" y="44" text-anchor="middle" font-family="${serif}" font-size="37" font-weight="700" fill="#fbf4e5">風</text>
    <text x="80" y="29" font-family="${serif}" font-size="31" font-weight="700" letter-spacing="2" fill="#1d1b17">Vector</text>
    <text x="81" y="55" font-family="${sans}" font-size="14" letter-spacing="5" fill="#746b5d">个人随笔 · 自留地</text>
  </g>

  <text x="80" y="297" font-family="${serif}" font-size="82" font-weight="700" letter-spacing="3" fill="#1d1b17">把一些想法，</text>
  <text x="80" y="405" font-family="${serif}" font-size="82" font-weight="700" letter-spacing="3" fill="#1d1b17">留在<tspan fill="#b23b27">时间</tspan>里。</text>
  <path d="M242 419C288 408 344 424 396 413C410 410 422 410 432 412" fill="none" stroke="#b23b27" stroke-width="4.5" stroke-linecap="round" opacity=".82"/>

  <line x1="80" y1="465" x2="688" y2="465" stroke="#1d1b17" stroke-opacity=".16" stroke-width="1"/>
  <text x="80" y="509" font-family="${serif}" font-size="23" letter-spacing="1.2" fill="#5d5548">这里不追热点，也不为流量写作。</text>
  <text x="80" y="545" font-family="${serif}" font-size="23" letter-spacing="1.2" fill="#5d5548">只把慢慢长出来的念头，一字一句记下来。</text>
  <text x="81" y="596" font-family="Georgia, Times New Roman, serif" font-size="14" font-style="italic" letter-spacing="3" fill="#958b7c">ESSAYS · SINCE 2026</text>
</svg>
`;

const appIcon = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" fill="#ad3526"/>
  <rect x="15" y="15" width="150" height="150" rx="19" fill="none" stroke="#fbf4e5" stroke-opacity=".42" stroke-width="3.2"/>
  <text x="90" y="131" text-anchor="middle" font-family="${serif}" font-size="112" font-weight="700" fill="#fbf4e5">風</text>
</svg>
`;

await mkdir(publicDir, { recursive: true });

await sharp(Buffer.from(socialCard)).png({ compressionLevel: 9 }).toFile(join(publicDir, 'og.png'));
await sharp(Buffer.from(appIcon)).png({ compressionLevel: 9 }).toFile(join(publicDir, 'apple-touch-icon.png'));

console.log('已生成 public/og.png (1200×630) 与 public/apple-touch-icon.png (180×180)。');
