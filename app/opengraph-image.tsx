import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
export const alt = 'Think Sriram — Better Careers, Brighter Futures.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default async function OpenGraphImage() {
  const mark = await readFile(path.join(process.cwd(), 'public/images/brand-mark-light.png'));
  return new ImageResponse(<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', background: '#0a1f38', color: '#ffffff', padding: 72 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <img alt="" src={'data:image/png;base64,' + mark.toString('base64')} width={72} height={72} />
      <div style={{ fontSize: 26, letterSpacing: 6, fontWeight: 700 }}>THINK SRIRAM</div>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'serif', fontSize: 84, lineHeight: 1.06 }}><span>Better Careers,</span><span style={{ color: '#d99a1e' }}>Brighter Futures.</span></div>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#b8c3d1', borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: 28 }}><span>Careers · Technology · Learning · Better Decisions</span><span>thinksriram.com</span></div>
  </div>, size);
}
