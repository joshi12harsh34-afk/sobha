import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db/connection';
import { updateLeadSchema } from '@/lib/validations/lead';

// GET /api/leads/[id] - Get lead by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const result = await query('SELECT * FROM leads WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'Lead not found',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      lead: result.rows[0],
    });
  } catch (error: any) {
    console.error('Error fetching lead:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Server error while fetching lead',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}

// PUT /api/leads/[id] - Update lead
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Validate input
    const validationResult = updateLeadSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          errors: validationResult.error.errors,
        },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // Build update query dynamically
    const updateFields: string[] = [];
    const updateValues: any[] = [];
    let paramIndex = 1;

    if (data.status) {
      updateFields.push(`status = $${paramIndex++}`);
      updateValues.push(data.status);
    }
    if (data.notes !== undefined) {
      updateFields.push(`notes = $${paramIndex++}`);
      updateValues.push(data.notes);
    }
    if (data.assignedTo !== undefined) {
      updateFields.push(`assigned_to = $${paramIndex++}`);
      updateValues.push(data.assignedTo);
    }

    // Update timestamps based on status
    if (data.status === 'contacted') {
      updateFields.push(`contacted_at = CURRENT_TIMESTAMP`);
    }
    if (data.status === 'converted') {
      updateFields.push(`converted_at = CURRENT_TIMESTAMP`);
    }

    if (updateFields.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'No fields to update',
        },
        { status: 400 }
      );
    }

    updateValues.push(id);
    const updateQuery = `
      UPDATE leads 
      SET ${updateFields.join(', ')}
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const result = await query(updateQuery, updateValues);

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'Lead not found',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Lead updated successfully',
      lead: result.rows[0],
    });
  } catch (error: any) {
    console.error('Error updating lead:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Server error while updating lead',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}

// DELETE /api/leads/[id] - Delete lead
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const result = await query('DELETE FROM leads WHERE id = $1 RETURNING id', [
      id,
    ]);

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'Lead not found',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Lead deleted successfully',
    });
  } catch (error: any) {
    console.error('Error deleting lead:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Server error while deleting lead',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}
