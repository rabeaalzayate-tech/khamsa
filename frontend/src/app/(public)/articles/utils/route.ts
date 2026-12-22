import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

// This legacy URL referred to a code directory, never an article.
export function GET() {
  return new NextResponse('Not found', {
    status: 404,
    headers: { 'X-Robots-Tag': 'noindex' },
  });
}
