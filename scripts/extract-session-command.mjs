import fs from 'node:fs';

const [file, patternText, beforeText] = process.argv.slice(2);
const pattern = new RegExp(patternText, 'i');
const before = Number(beforeText || Number.MAX_SAFE_INTEGER);
const records = fs.readFileSync(file, 'utf8').split(/\r?\n/).filter(Boolean).map((line, index) => ({ line: index + 1, record: JSON.parse(line) }));
const calls = new Map();
for (const { line, record } of records) {
  if (line >= before) break;
  const payload = record.payload || {};
  if (payload.type === 'custom_tool_call' && payload.name === 'exec' && pattern.test(payload.input || '')) {
    calls.set(payload.call_id, { line, input: payload.input });
  }
  if (payload.type === 'custom_tool_call_output' && calls.has(payload.call_id)) {
    const call = calls.get(payload.call_id);
    console.log(`CALL_LINE=${call.line}\n${call.input}\nOUTPUT_LINE=${line}`);
    for (const part of Array.isArray(payload.output) ? payload.output : []) {
      if (part.text) console.log(part.text);
    }
  }
}
