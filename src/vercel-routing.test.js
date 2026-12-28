import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, test } from 'vitest';

const vercelConfigPath = resolve(process.cwd(), 'vercel.json');

describe('Vercel SPA routing', () => {
  test('serves static files first and falls back to the React app for direct page URLs', () => {
    expect(existsSync(vercelConfigPath)).toBe(true);

    const config = JSON.parse(readFileSync(vercelConfigPath, 'utf8'));
    expect(config.routes).toEqual([
      { handle: 'filesystem' },
      { src: '/.*', dest: '/index.html' },
    ]);
  });
});
