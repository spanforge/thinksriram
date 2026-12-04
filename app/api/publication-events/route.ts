import { NextRequest } from 'next/server';
const events = new Set([
  'article_view', 'subscribe_click', 'substack_click',
  'project_view', 'resource_view', 'capability_view', 'collection_view', 'book_click', 'resource_search',
  // Restructuring Spec V1.0, §12. subscribe_success and enquiry_submit are omitted until confirmable.
  'pillar_open', 'article_open', 'course_start', 'lesson_open', 'framework_open', 'book_open', 'venture_click',
]);
export async function POST(request: NextRequest) {
  if (process.env.NEXT_PUBLIC_PUBLICATION_ANALYTICS !== 'true') return new Response(null, { status: 204 });
  if (request.headers.get('origin') !== request.nextUrl.origin) return new Response(null, { status: 403 });
  const text = await request.text();
  if (text.length > 512) return new Response(null, { status: 400 });
  try {
    const { event, path } = JSON.parse(text);
    if (!events.has(event) || typeof path !== 'string' || path.length > 200 || !/^\/[a-z0-9/-]*$/.test(path)) return new Response(null, { status: 400 });
    console.info(JSON.stringify({ type: 'publication_metric', event, path }));
    return new Response(null, { status: 204 });
  } catch { return new Response(null, { status: 400 }); }
}
