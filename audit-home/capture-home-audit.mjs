import fs from 'node:fs/promises';

const targets = await fetch('http://127.0.0.1:9223/json').then((r) => r.json());
const target = targets.find((item) => item.type === 'page' && item.url === 'http://localhost:5192/');
if (!target) throw new Error('HOME target not found');

const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true });
  socket.addEventListener('error', reject, { once: true });
});

let id = 0;
const pending = new Map();
socket.addEventListener('message', (event) => {
  const message = JSON.parse(event.data);
  if (!message.id || !pending.has(message.id)) return;
  const { resolve, reject } = pending.get(message.id);
  pending.delete(message.id);
  if (message.error) reject(new Error(message.error.message));
  else resolve(message.result);
});

function send(method, params = {}) {
  const commandId = ++id;
  socket.send(JSON.stringify({ id: commandId, method, params }));
  return new Promise((resolve, reject) => pending.set(commandId, { resolve, reject }));
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function captureSet(prefix, width, height, deviceScaleFactor = 1) {
  await send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor,
    mobile: width < 600,
    screenWidth: width,
    screenHeight: height,
  });
  await send('Page.reload', { ignoreCache: true });
  await sleep(1800);
  const layout = await send('Runtime.evaluate', {
    expression: '({height: document.documentElement.scrollHeight, viewport: innerHeight})',
    returnByValue: true,
  });
  const totalHeight = layout.result.value.height;
  const step = Math.max(1, height - 80);
  let index = 1;
  for (let y = 0; y < totalHeight; y += step) {
    await send('Runtime.evaluate', { expression: `scrollTo(0, ${y})` });
    await sleep(350);
    const shot = await send('Page.captureScreenshot', { format: 'png', fromSurface: true });
    await fs.writeFile(`D:/建站（独立站）/audit-home/${prefix}-${String(index).padStart(2, '0')}.png`, Buffer.from(shot.data, 'base64'));
    index += 1;
  }
  return { totalHeight, count: index - 1 };
}

const desktop = await captureSet('desktop', 1440, 900);
const mobile = await captureSet('mobile', 390, 844, 1);
console.log(JSON.stringify({ desktop, mobile }));
socket.close();
