import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';
export default async function Icon() {
  const image = await readFile(path.join(process.cwd(), 'public/images/brand-mark.png'));
  return new ImageResponse(<div style={{ width: 180, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#faf8f4' }}><img alt="" src={'data:image/png;base64,' + image.toString('base64')} width={136} height={136} /></div>, size);
}
