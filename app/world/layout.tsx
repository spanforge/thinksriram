import type { Metadata } from 'next';
import { WorldFrame } from '@/components/WorldClient';
import './world.css';

export const metadata: Metadata = {
  title: { default: 'Understand the World', template: '%s | Understand the World' },
  description: 'Original lessons and practical tools for understanding economics, money, business and technology.',
  manifest: '/world/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'Understand the World' },
};
export default function WorldLayout({ children }: { children: React.ReactNode }) {
  return <WorldFrame>{children}</WorldFrame>;
}
