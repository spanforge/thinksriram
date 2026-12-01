import { ventures } from '@/lib/areas';

/**
 * An in-content invitation to talk to Sriram through Adoptrivo. Used only where the
 * reader is likely to be weighing a product or business idea; never in navigation.
 */
export function AdoptrivoInvite({ eyebrow = 'Working on a product idea?', lead }: { eyebrow?: string; lead: string }) {
  const { name, url, contactUrl } = ventures.adoptrivo;
  return <aside className="adoptrivo-invite" aria-label={`Talk it through with Sriram at ${name}`}>
    <p className="eyebrow">{eyebrow}</p>
    <p className="adoptrivo-invite-lead">{lead}</p>
    <p className="adoptrivo-invite-note"><a href={url} rel="noopener">{name}</a> is my early-stage startup, separate from Think Sriram. Bring one real question: whether an idea matters to customers, who to start with, or why people try a product but don’t come back.</p>
    <a className="brand-button" href={contactUrl} rel="noopener">Discuss your question ↗</a>
  </aside>;
}
