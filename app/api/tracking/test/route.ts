import { NextRequest, NextResponse } from 'next/server';

/**
 * Test endpoint to verify header capture
 * GET /api/tracking/test
 */
export async function GET(request: NextRequest) {
  // Get all headers
  const allHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    allHeaders[key] = value;
  });

  // Try to get IP address
  const ipAddress =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    request.headers.get('x-client-ip') ||
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('true-client-ip') ||
    request.headers.get('x-cluster-client-ip') ||
    request.headers.get('forwarded')?.match(/for=([^;]+)/)?.[1] ||
    'unknown';

  const userAgent = request.headers.get('user-agent') || 'unknown';
  const referrer = request.headers.get('referer') || request.headers.get('referrer') || null;

  return NextResponse.json({
    success: true,
    message: 'Header test endpoint',
    headers: {
      ipAddress,
      userAgent,
      referrer,
      allHeaders: Object.keys(allHeaders),
      // Show some key headers (sanitized)
      accept: request.headers.get('accept'),
      'accept-language': request.headers.get('accept-language'),
      'accept-encoding': request.headers.get('accept-encoding'),
      host: request.headers.get('host'),
      connection: request.headers.get('connection'),
    },
    // In development, show all headers
    ...(process.env.NODE_ENV === 'development' && {
      allHeaderValues: allHeaders,
    }),
  });
}
