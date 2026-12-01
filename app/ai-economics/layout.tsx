import { AiEconomicsNavigation } from '@/components/AiEconomicsNavigation';
import { aiEconomicsPath, formats, previewEnabled, visibleEntries } from '@/lib/ai-economics';
import './ai-economics.css';

export default function AiEconomicsLayout({ children }: { children: React.ReactNode }) {
  const entries = visibleEntries();
  const preview = previewEnabled();
  const destinations: [string, string][] = [['Overview', aiEconomicsPath]];
  for (const [type, format] of Object.entries(formats)) {
    if (entries.some(entry => entry.contentType === type)) destinations.push([format.plural, `${aiEconomicsPath}/${format.section}`]);
  }
  if (entries.length) destinations.push(['Subjects', `${aiEconomicsPath}/topics`]);
  if (preview) destinations.push(['Editorial register', `${aiEconomicsPath}/register`]);
  return <div className="shell aie">
    {preview && <aside className="aie-preview" role="note">
      <strong>Editorial preview.</strong> Content that hasn’t been approved is visible because <code>AI_ECONOMICS_PREVIEW</code> is on in this dev server. Production builds hide it and never turn preview on.
    </aside>}
    <AiEconomicsNavigation destinations={destinations} />
    {children}
  </div>;
}
