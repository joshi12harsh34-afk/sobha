import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db/connection';
import { trackingSchema } from '@/lib/validations/tracking';

// Helper to get client IP and user agent with all headers
function getRequestMetadata(request: NextRequest) {
  // Get all headers first
  const allHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    allHeaders[key] = value;
  });
  
  // Try multiple headers for IP address (in order of preference)
  // Note: In development, IP might be ::1 (IPv6 localhost) or 127.0.0.1
  const ipAddress =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    request.headers.get('x-client-ip') ||
    request.headers.get('cf-connecting-ip') || // Cloudflare
    request.headers.get('true-client-ip') || // Cloudflare Enterprise
    request.headers.get('x-cluster-client-ip') ||
    request.headers.get('forwarded')?.match(/for=([^;]+)/)?.[1] || // Standard Forwarded header
    'unknown';
  
  const userAgent = request.headers.get('user-agent') || 'unknown';
  const referrer = request.headers.get('referer') || request.headers.get('referrer') || null;
  
  return { ipAddress, userAgent, referrer, allHeaders };
}

// POST /api/tracking - Track user activity
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { ipAddress, userAgent, referrer, allHeaders } = getRequestMetadata(request);

    // Log headers in development for debugging
    if (process.env.NODE_ENV === 'development') {
      console.log('Tracking Request Headers:', {
        ipAddress,
        userAgent,
        referrer,
        allHeaders: Object.keys(allHeaders),
      });
    }

    // Validate input
    const validationResult = trackingSchema.safeParse(body);
    if (!validationResult.success) {
      console.error('Tracking validation error:', validationResult.error.errors);
      return NextResponse.json(
        {
          success: false,
          errors: validationResult.error.errors,
        },
        { 
          status: 400,
          headers: {
            'Cache-Control': 'no-store, max-age=0',
          }
        }
      );
    }

    const data = validationResult.data;

    // Generate event name if not provided
    let eventName = data.eventName;
    if (!eventName || eventName.trim() === '') {
      // Generate event name based on event type and pathname
      const pathname = data.pathname || '';
      const pathSegment = pathname === '/' ? 'home' : pathname.replace(/^\//, '').replace(/\//g, '_') || 'unknown';
      eventName = `${data.eventType}_${pathSegment}`;
    }

    // Combine metadata with header information for debugging
    const enhancedMetadata = {
      ...(data.metadata || {}),
      // Store header information in metadata for debugging
      _headers: {
        ipAddress,
        userAgent,
        referrer,
        // Store all header keys (not values for privacy)
        headerKeys: Object.keys(allHeaders),
        // Store specific useful headers
        acceptLanguage: allHeaders['accept-language'] || null,
        acceptEncoding: allHeaders['accept-encoding'] || null,
        connection: allHeaders['connection'] || null,
        host: allHeaders['host'] || null,
      },
    };

    // Insert tracking data
    const result = await query(
      `INSERT INTO user_activity 
       (event_type, event_name, page_url, pathname, search_params, event_source_url, 
        fbp, fbc, user_name, user_email, user_phone, ip_address, user_agent, referrer, metadata)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
       RETURNING id, created_at`,
      [
        data.eventType,
        eventName,
        data.pageUrl,
        data.pathname || null,
        data.searchParams || null,
        data.eventSourceUrl || null,
        data.fbp || null,
        data.fbc || null,
        data.userName || null,
        data.userEmail || null,
        data.userPhone || null,
        ipAddress,
        userAgent,
        referrer,
        JSON.stringify(enhancedMetadata),
      ]
    );

    // Log successful tracking in development
    if (process.env.NODE_ENV === 'development') {
      console.log('Tracking saved:', {
        id: result.rows[0].id,
        eventType: data.eventType,
        eventName: eventName, // Use the generated/actual event name
        originalEventName: data.eventName || '(generated)',
        ipAddress,
        userAgent: userAgent.substring(0, 50) + '...',
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Activity tracked successfully',
        trackingId: result.rows[0].id,
      },
      { 
        status: 201,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        }
      }
    );
  } catch (error: any) {
    console.error('Error tracking activity:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Server error while tracking activity',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { 
        status: 500,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        }
      }
    );
  }
}

// GET /api/tracking - Get tracking statistics (optional, for admin)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const eventType = searchParams.get('eventType');
    const limit = parseInt(searchParams.get('limit') || '100');

    let queryText = 'SELECT * FROM user_activity';
    const params: any[] = [];
    let paramIndex = 1;

    if (eventType) {
      queryText += ` WHERE event_type = $${paramIndex++}`;
      params.push(eventType);
    }

    queryText += ` ORDER BY created_at DESC LIMIT $${paramIndex}`;
    params.push(limit);

    const result = await query(queryText, params);

    return NextResponse.json({
      success: true,
      activities: result.rows,
      count: result.rows.length,
    }, {
      headers: {
        'Cache-Control': 'private, max-age=60',
      }
    });
  } catch (error: any) {
    console.error('Error fetching tracking data:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Server error while fetching tracking data',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { 
        status: 500,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        }
      }
    );
  }
}
