import fs from 'node:fs';
import path from 'node:path';

const [sessionFile, sourceRoot, targetRoot] = process.argv.slice(2);
if (!sessionFile || !sourceRoot || !targetRoot) throw new Error('Usage: node reconstruct-yesterday.mjs <session> <source> <target>');

const normalize = (value) => value.replace(/\r\n/g, '\n');
const records = fs.readFileSync(sessionFile, 'utf8').split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
const patches = [];

for (const record of records) {
  const payload = record.payload;
  if (payload?.type !== 'custom_tool_call' || payload.name !== 'exec' || !payload.input?.includes('tools.apply_patch')) continue;
  const match = payload.input.match(/const patch = ("(?:\\.|[^"\\])*");/s);
  if (!match) continue;
  patches.push({ timestamp: record.timestamp, text: JSON.parse(match[1]) });
}

const relativeTarget = (originalPath) => {
  const cleaned = originalPath.trim().replace(/\\/g, '/');
  const source = sourceRoot.replace(/\\/g, '/').replace(/\/$/, '');
  const relative = cleaned.toLowerCase().startsWith(source.toLowerCase())
    ? cleaned.slice(source.length).replace(/^\//, '')
    : cleaned.replace(/^[A-Za-z]:\//, '').replace(/^.*?建站（独立站）\//, '');
  return path.join(targetRoot, ...relative.split('/'));
};

let reversed = 0;
const warnings = [];

for (const entry of patches.reverse()) {
  const sections = entry.text.split(/^\*\*\* (?=(?:Update|Add|Delete) File:)/m).slice(1);
  for (const section of sections.reverse()) {
    const firstBreak = section.indexOf('\n');
    const header = (firstBreak === -1 ? section : section.slice(0, firstBreak)).trim();
    const body = firstBreak === -1 ? '' : section.slice(firstBreak + 1).replace(/\n?\*\*\* End Patch[\s\S]*$/, '');
    const headerMatch = header.match(/^(Update|Add|Delete) File: (.+)$/);
    if (!headerMatch) continue;
    const [, action, originalPath] = headerMatch;
    const target = relativeTarget(originalPath);

    if (action === 'Add') {
      if (fs.existsSync(target)) fs.rmSync(target, { recursive: true, force: true });
      reversed += 1;
      continue;
    }

    if (action === 'Delete') {
      const restored = body.split('\n').filter((line) => line.startsWith('-')).map((line) => line.slice(1)).join('\n');
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, restored, 'utf8');
      reversed += 1;
      continue;
    }

    if (!fs.existsSync(target)) {
      warnings.push(`${entry.timestamp}: missing ${target}`);
      continue;
    }

    let content = normalize(fs.readFileSync(target, 'utf8'));
    const hunks = body.split(/^@@.*$/m).slice(1).reverse();
    for (const hunk of hunks) {
      const lines = hunk.replace(/^\n/, '').split('\n');
      while (lines.length && (lines.at(-1) === '' || lines.at(-1).startsWith('*** '))) lines.pop();
      const current = lines.filter((line) => !line.startsWith('-')).map((line) => /^[ +]/.test(line) ? line.slice(1) : line).join('\n');
      const previous = lines.filter((line) => !line.startsWith('+')).map((line) => /^[ -]/.test(line) ? line.slice(1) : line).join('\n');
      const position = content.indexOf(current);
      if (position === -1) {
        warnings.push(`${entry.timestamp}: hunk not found in ${target}`);
        continue;
      }
      content = content.slice(0, position) + previous + content.slice(position + current.length);
      reversed += 1;
    }
    fs.writeFileSync(target, content, 'utf8');
  }
}

console.log(JSON.stringify({ patches: patches.length, reversed, warnings: warnings.length, warningSamples: warnings.slice(0, 20) }, null, 2));
