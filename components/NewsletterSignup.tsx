import { publication } from '@/lib/publication';
export function NewsletterSignup({ id = 'publication-subscribe' }: { id?: string }) {
  return <section className="newsletter" aria-labelledby={id + '-heading'}>
    <p className="eyebrow">THINK SRIRAM ON SUBSTACK</p>
    <h2 id={id + '-heading'}>Stay Curious. Keep Learning.</h2>
    <p>Get new research, frameworks and selected insights on human development, business and artificial intelligence, so you can think through change before it reaches your desk.</p>
    <a className="brand-button" href={publication.subscribeUrl}>Subscribe on Substack <span aria-hidden="true">↗</span></a>
    <p className="subscription-note">Subscriptions are managed by Substack. No email address is collected on this website.</p>
  </section>;
}
