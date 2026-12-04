import { describe, expect, it } from 'vitest';
import path from 'node:path';
import sharp from 'sharp';

const LOGO = path.resolve(__dirname, '../../public/logo.png');

async function alphaAt(x: number, y: number) {
  const { data, info } = await sharp(LOGO).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return data[(y * info.width + x) * info.channels + 3];
}

describe('logo.png', () => {
  it('köşe saydam, merkez opak', async () => {
    const { width, height } = await sharp(LOGO).metadata();
    expect(width).toBe(640);
    expect(await alphaAt(0, 0)).toBe(0);
    expect(await alphaAt(Math.floor(width! / 2), Math.floor(height! / 2))).toBe(255);
  });
});
