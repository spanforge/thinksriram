import type { Metadata } from 'next';
import Link from 'next/link';
import { BookCover } from '@/components/BookReader';
import { bookPath, books } from '@/lib/books';
import { frameworkPath, frameworksFor } from '@/lib/frameworks';

export const metadata: Metadata = {
  title: 'Books',
  description: 'Read books by Sriram Srinivasan online for free, including Think Beyond AI and Before You Reach a Conclusion.',
  alternates: { canonical: '/books' },
};

/** Learning and research that each book connects to. */
const companions: Record<string, { label: string; href: string }[]> = {
  'think-beyond-ai': [
    { label: 'The Human Advantage Project: companion resources', href: '/human-advantage' },
    { label: 'AI Literacy for Beginners', href: '/learn/ai/literacy' },
    { label: 'Research: The Economics of AI Verification', href: '/ai-economics/research/the-economics-of-ai-verification' },
  ],
  'before-you-reach-a-conclusion': [
    { label: 'Critical thinking on the Learn page', href: '/learn#learn-thinking' },
    { label: 'Start Here: five short reads', href: '/start-here' },
  ],
};

export default function BooksPage() {
  return <div className="shell book-page">
    <h1>Books</h1>
    {books.map(book => {
      const related = frameworksFor(bookPath(book));
      const extra = companions[book.slug] ?? [];
      return <article className="book-hero" key={book.slug}>
        <Link href={bookPath(book)}><BookCover book={book} /></Link>
        <div>
          <p className="book-series">{book.series}</p>
          <h2>{book.title}</h2>
          <p className="book-subtitle">{book.subtitle}</p>
          <p className="book-byline">{book.author}</p>
          <p>{book.description}</p>
          <p className="book-availability">Free to read online, no sign-up.</p>
          <div className="book-actions"><Link className="book-primary" href={bookPath(book)}
            aria-label={`Explore the book: ${book.title}`}>Explore the book</Link></div>
          {(related.length > 0 || extra.length > 0) && <div className="book-crosslinks">
            {related.length > 0 && <p><strong>Frameworks from this book:</strong> {related.map((framework, index) => <span key={framework.slug}>{index > 0 && ' · '}<Link href={frameworkPath(framework.slug)}>{framework.name}</Link></span>)}</p>}
            {extra.length > 0 && <p><strong>Keep going:</strong> {extra.map((item, index) => <span key={item.href}>{index > 0 && ' · '}<Link href={item.href}>{item.label}</Link></span>)}</p>}
          </div>}
        </div>
      </article>;
    })}
  </div>;
}
