import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGUAGES, POSTER_COPY } from './copy.js';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const root = resolve(scriptDir, '../..');

export const POSTER_LAYOUTS = {
  'global-supply': { width: 1672, height: 941, kind: 'global', source: 'src/assets/global-footwear-supply-partner-banner-gaomi.png' },
  'lightweight-shoe': { width: 1122, height: 1402, kind: 'shoe3', source: 'src/assets/lightweight-custom-safety-shoe-poster.png' },
  'heavy-duty-boot': { width: 1122, height: 1402, kind: 'shoe4', source: 'src/assets/heavy-industrial-safety-boot-poster.png' },
  'manufacturing-warehousing': { width: 1073, height: 1466, kind: 'warehousing', source: 'src/assets/capabilities/manufacturing-warehousing.png' },
  'manufacturing-process': { width: 1097, height: 1434, kind: 'process', source: 'src/assets/capabilities/manufacturing-process.png' },
  'quality-control': { width: 1077, height: 1461, kind: 'quality', source: 'src/assets/capabilities/quality-control.png' },
  'compliance-documents': { width: 1055, height: 1491, kind: 'compliance', source: 'src/assets/capabilities/compliance-documents.png' },
  'customization-cooperation': { width: 1075, height: 1464, kind: 'customization', source: 'src/assets/capabilities/customization-cooperation.png' },
};

const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const rtl = (language) => language === 'ar';
const imageCache = new Map();

function embeddedPng(source) {
  if (!imageCache.has(source)) {
    imageCache.set(source, `data:image/png;base64,${readFileSync(resolve(root, source)).toString('base64')}`);
  }
  return imageCache.get(source);
}

function wrapText(value, maxChars, maxLines = 2) {
  const text = String(value).trim();
  const words = text.includes(' ') ? text.split(/\s+/) : [...text];
  const separator = text.includes(' ') ? ' ' : '';
  const output = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current}${separator}${word}` : word;
    if (candidate.length <= maxChars || !current) current = candidate;
    else {
      output.push(current);
      current = word;
    }
  }
  if (current) output.push(current);
  if (output.length <= maxLines) return output;
  return [...output.slice(0, maxLines - 1), output.slice(maxLines - 1).join(separator)];
}

function lines(values, { x, y, size, gap = size * 1.08, weight = 700, fill = '#fff', anchor = 'start', language }) {
  const direction = rtl(language) ? ' direction="rtl" unicode-bidi="embed"' : '';
  return `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}"${direction}>${values.map((line, index) => `<tspan x="${x}" dy="${index ? gap : 0}">${esc(line)}</tspan>`).join('')}</text>`;
}

function panelLabels(labels, { x, y, width, rowHeight, language, light = false, columns = 1 }) {
  const foreground = light ? '#0b2340' : '#fff';
  const secondary = light ? '#43566e' : '#c6d5e4';
  return labels.map((entry, index) => {
    const [heading, body] = entry.split('|');
    const col = index % columns;
    const row = Math.floor(index / columns);
    const cellWidth = width / columns;
    const left = x + col * cellWidth;
    const top = y + row * rowHeight;
    const anchor = 'start';
    const numberX = rtl(language) ? left + cellWidth - 20 : left + 20;
    const textX = rtl(language) ? left + cellWidth - 68 : left + 68;
    const usableWidth = Math.max(150, cellWidth - 88);
    const headingSize = Math.min(22, Math.max(15, Math.floor(usableWidth / (Math.max(heading.length, 1) * 0.58))));
    const bodySize = columns > 1 ? 15 : 16;
    const bodyChars = Math.max(18, Math.floor(usableWidth / (bodySize * 0.55)));
    const bodyLines = body ? wrapText(body, bodyChars, rowHeight < 100 ? 2 : 3) : [];
    return `<g><text x="${numberX}" y="${top + 31}" fill="#ff7417" font-size="25" font-weight="800" text-anchor="${anchor}"${rtl(language) ? ' direction="rtl" unicode-bidi="embed"' : ''}>${String(index + 1).padStart(2, '0')}</text>${lines([heading], { x: textX, y: top + 31, size: headingSize, weight: 800, fill: foreground, anchor, language })}${bodyLines.length ? lines(bodyLines, { x: textX, y: top + 58, size: bodySize, gap: bodySize * 1.15, weight: 400, fill: secondary, anchor, language }) : ''}</g>`;
  }).join('');
}

function topBlock(copy, layout, language, height = 250) {
  const end = rtl(language);
  const x = end ? layout.width - 70 : 70;
  const anchor = 'start';
  const maxTitleLength = Math.max(...copy.title.map((value) => value.length));
  const preferredSize = layout.kind.startsWith('shoe') ? 64 : 42;
  const safeSize = Math.max(layout.kind.startsWith('shoe') ? 36 : 30, Math.floor((layout.width - 150) / (maxTitleLength * 0.62)));
  const titleSize = Math.min(preferredSize, safeSize);
  const titleGap = titleSize * 1.07;
  return `<rect x="42" y="28" width="${layout.width - 84}" height="${height}" rx="8" fill="#06233a" opacity="0.97"/>${copy.section?.length ? lines(copy.section, { x, y: 72, size: 21, weight: 800, fill: '#ff7417', anchor, language }) : ''}${lines(copy.title, { x, y: copy.section?.length ? 122 : 90, size: titleSize, gap: titleGap, anchor, language })}${copy.subtitle?.length ? lines(copy.subtitle, { x, y: copy.section?.length ? 220 : 290, size: layout.kind.startsWith('shoe') ? 27 : 20, weight: 400, fill: '#dce7f1', anchor, language }) : ''}`;
}

export function renderPoster(key, language) {
  const layout = POSTER_LAYOUTS[key];
  const copy = POSTER_COPY[key]?.[language];
  if (!layout || !copy || !LANGUAGES.includes(language)) throw new Error(`Unknown poster variant: ${key}/${language}`);
  const base = embeddedPng(layout.source);
  let overlay = '';

  if (layout.kind === 'global') {
    const centers = [250, 650, 1030, 1420];
    const anchor = 'start';
    const textX = rtl(language) ? 1612 : 60;
    const headlineSize = Math.min(54, Math.max(34, Math.floor(1510 / (copy.title[0].length * 0.62))));
    const subtitleSize = Math.min(25, Math.max(18, Math.floor(1510 / (copy.subtitle[0].length * 0.55))));
    overlay = `<rect x="30" y="15" width="1612" height="125" fill="#06233a" opacity="0.98"/>${lines(copy.title, { x: textX, y: 72, size: headlineSize, weight: 900, anchor, language })}${lines(copy.subtitle, { x: textX, y: 118, size: subtitleSize, weight: 600, anchor, language })}<rect x="70" y="755" width="1532" height="92" fill="#06233a" opacity="0.98"/>${copy.labels.map((label, i) => { const size = Math.min(26, Math.max(18, Math.floor(320 / (label.length * 0.58)))); return lines([label], { x: centers[i], y: 808, size, weight: 800, anchor: 'middle', language }); }).join('')}`;
  } else if (layout.kind === 'shoe3' || layout.kind === 'shoe4') {
    const centers = layout.kind === 'shoe3' ? [190, 560, 910] : [155, 430, 705, 975];
    overlay = `${topBlock(copy, layout, language, 345)}<rect x="35" y="1260" width="1052" height="95" rx="6" fill="#34383b" opacity="0.98"/>${copy.labels.map((label, i) => lines([label], { x: centers[i], y: 1317, size: layout.kind === 'shoe3' ? 29 : 25, weight: 800, anchor: 'middle', language })).join('')}`;
  } else if (layout.kind === 'warehousing') {
    overlay = `${topBlock(copy, layout, language, 260)}<rect x="55" y="805" width="963" height="140" rx="4" fill="#06233a" opacity="0.98"/>${panelLabels(copy.labels, { x: 74, y: 812, width: 925, rowHeight: 130, language, columns: 3 })}<rect x="55" y="1395" width="963" height="38" fill="#06233a" opacity="0.98"/>`;
  } else if (layout.kind === 'process') {
    overlay = `${topBlock(copy, layout, language, 235)}<rect x="56" y="592" width="987" height="53" fill="#06233a" opacity="0.98"/><rect x="56" y="935" width="987" height="56" fill="#06233a" opacity="0.98"/><rect x="56" y="1260" width="445" height="54" fill="#06233a" opacity="0.98"/>${copy.labels.map((label, i) => { const pos = [[150,625],[690,625],[150,972],[150,1298]][i]; return lines([`${String(i+1).padStart(2,'0')}  ${label}`], { x: pos[0], y: pos[1], size: 20, weight: 800, language }); }).join('')}<rect x="520" y="1050" width="525" height="270" fill="#06233a" opacity="0.98"/>${panelLabels(copy.labels, { x: 520, y: 1060, width: 510, rowHeight: 105, language, columns: 2 })}<rect x="60" y="1350" width="480" height="36" fill="#06233a" opacity="0.98"/>`;
  } else if (layout.kind === 'quality') {
    overlay = `${topBlock(copy, layout, language, 240)}<rect x="54" y="1080" width="970" height="300" fill="#06233a" opacity="0.98"/>${panelLabels(copy.labels, { x: 54, y: 1090, width: 970, rowHeight: 140, language, columns: 3 })}<rect x="55" y="1400" width="520" height="34" fill="#06233a" opacity="0.98"/>`;
  } else if (layout.kind === 'compliance') {
    overlay = `${topBlock(copy, layout, language, 225)}<rect x="42" y="982" width="970" height="445" fill="#f7f6f2" opacity="0.99"/>${panelLabels(copy.labels, { x: 55, y: 995, width: 940, rowHeight: 82, language, light: true })}`;
  } else if (layout.kind === 'customization') {
    overlay = `${topBlock(copy, layout, language, 225)}<rect x="45" y="900" width="955" height="455" fill="#06233a" opacity="0.98"/>${panelLabels(copy.labels, { x: 58, y: 910, width: 920, rowHeight: 86, language })}<rect x="55" y="1385" width="520" height="34" fill="#06233a" opacity="0.98"/>`;
  }

  const opaqueOverlay = overlay.replaceAll('opacity="0.97"', 'opacity="1"').replaceAll('opacity="0.98"', 'opacity="1"').replaceAll('opacity="0.99"', 'opacity="1"');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${layout.width} ${layout.height}" width="${layout.width}" height="${layout.height}" lang="${language}"><style>text{font-family:Arial,"Noto Sans SC","Segoe UI",sans-serif}</style><image href="${base}" width="${layout.width}" height="${layout.height}"/>${opaqueOverlay}</svg>`;
}

export function renderHero() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1672 941" width="1672" height="941"><defs><linearGradient id="cover" x1="0" x2="1"><stop offset="0" stop-color="#061b2b" stop-opacity="1"/><stop offset="0.72" stop-color="#061b2b" stop-opacity="1"/><stop offset="1" stop-color="#061b2b" stop-opacity="0"/></linearGradient></defs><image href="${embeddedPng('src/assets/hero-page-01-refined.png')}" width="1672" height="941"/><rect x="130" y="185" width="650" height="520" fill="url(#cover)"/></svg>`;
}

export function generateAll() {
  const outputRoot = resolve(root, 'src/assets/localized-marketing');
  for (const [key, layout] of Object.entries(POSTER_LAYOUTS)) {
    const dir = resolve(outputRoot, key);
    mkdirSync(dir, { recursive: true });
    for (const language of LANGUAGES) writeFileSync(resolve(dir, `${key}.${language}.svg`), renderPoster(key, language), 'utf8');
  }
  mkdirSync(resolve(outputRoot, 'hero'), { recursive: true });
  writeFileSync(resolve(outputRoot, 'hero/hero.language-neutral.svg'), renderHero(), 'utf8');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) generateAll();
