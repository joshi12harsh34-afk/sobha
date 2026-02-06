import { NextRequest, NextResponse } from 'next/server';
import { query, getClient } from '@/lib/db/connection';
import { createLeadSchema, updateLeadSchema } from '@/lib/validations/lead';

// Helper to get client IP and user agent
function getRequestMetadata(request: NextRequest) {
  const ipAddress =
    request.headers.get('x-forwarded-for')?.split(',')[0] ||
    request.headers.get('x-real-ip') ||
    'unknown';
  const userAgent = request.headers.get('user-agent') || 'unknown';
  return { ipAddress, userAgent };
}

import { upsertLead } from '@/lib/db/queries';

// POST /api/leads - Create or update a lead
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { ipAddress, userAgent } = getRequestMetadata(request);

    // Use unified upsertLead logic
    const { lead, isExisting, submittedCount } = await upsertLead({
      name: body.name,
      phone: body.phone,
      projectInterested: body.projectInterested || 'General',
      email: body.email,
      ipAddress,
      userAgent,
      source: body.source || 'Website'
    });

    return NextResponse.json(
      {
        success: true,
        message: isExisting
          ? 'You already submitted the form with these details. We will reach you soon!'
          : 'Lead created successfully',
        lead,
        isExisting,
        submittedCount,
      },
      { status: isExisting ? 200 : 201 }
    );
  } catch (error: any) {
    console.error('Error creating lead:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Server error while creating lead',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}

// GET /api/leads - Get all leads (with pagination and filtering)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const sortBy = searchParams.get('sortBy') || 'created_at';
    const order = searchParams.get('order') || 'desc';

    // Build query
    let whereClause = '';
    const queryParams: any[] = [];
    let paramIndex = 1;

    if (status) {
      whereClause = `WHERE status = $${paramIndex}`;
      queryParams.push(status);
      paramIndex++;
    }

    // Validate sortBy to prevent SQL injection
    const allowedSortColumns = ['created_at', 'status', 'name', 'phone', 'email'];
    const sortColumn = allowedSortColumns.includes(sortBy) ? sortBy : 'created_at';
    const sortOrder = order.toLowerCase() === 'asc' ? 'ASC' : 'DESC';

    const offset = (page - 1) * limit;

    // Get leads
    const leadsQuery = `
      SELECT * FROM leads 
      ${whereClause}
      ORDER BY ${sortColumn} ${sortOrder}
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;
    queryParams.push(limit, offset);

    const leadsResult = await query(leadsQuery, queryParams);

    // Get total count
    const countQuery = `SELECT COUNT(*) as total FROM leads ${whereClause}`;
    const countParams = status ? [status] : [];
    const countResult = await query(countQuery, countParams);
    const total = parseInt(countResult.rows[0].total);

    return NextResponse.json({
      success: true,
      leads: leadsResult.rows,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.error('Error fetching leads:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Server error while fetching leads',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}
