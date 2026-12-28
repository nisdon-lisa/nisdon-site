import fs from 'node:fs';

const [file, startText, endText] = process.argv.slice(2);
const start = Number(startText);
const end = Number(endText);
const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
for (let index = start - 1; index < Math.min(end, lines.length); index += 1) {
  if (!lines[index]) continue;
  const record = JSON.parse(lines[index]);
  const payload = record.payload || {};
  const summary = {
    line: index + 1,
    timestamp: record.timestamp,
    recordType: record.type,
    payloadType: payload.type,
    name: payload.name,
    id: payload.id,
    call_id: payload.call_id,
    command: payload.command?.slice?.(0, 350),
    input: payload.input?.slice?.(0, 350),
    output: payload.output?.text?.slice?.(0, 1000) || payload.output?.slice?.(0, 1000),
  };
  console.log(JSON.stringify(summary));
}
