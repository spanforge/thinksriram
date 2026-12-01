import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
export const size = { width: 64, height: 64 };
export const contentType = 'image/png';
export default async function Icon() {
  const image = await readFile(path.join(process.cwd(), 'public/images/brand-mark.png'));
  return new ImageResponse(<div style={{ width: 64, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent' }}><img alt="" src={'data:image/png;base64,' + image.toString('base64')} width={60} height={60} /></div>, size);
}
