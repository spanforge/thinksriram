import { ImageResponse } from 'next/og';
import { getAllContent } from '@/lib/content';
import { notFound } from 'next/navigation';
import { authorName } from '@/lib/site';
export const alt = 'Writing by ' + authorName;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getAllContent().find(p => p.slug === slug);
  if (!p) notFound();
  return new ImageResponse(<div style={{ background: '#faf8f4', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, color: '#0e1b2c', borderTop: '10px solid #0f2a4a' }}>
    <div style={{ fontSize: 24, letterSpacing: 5, fontWeight: 700, color: '#b97f0f' }}>THINK SRIRAM</div>
    <div style={{ fontSize: 62, lineHeight: 1.12, fontFamily: 'serif' }}>{p.title}</div>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#5b6472' }}><span>{authorName}</span><span>thinksriram.com</span></div>
  </div>, size);
}
