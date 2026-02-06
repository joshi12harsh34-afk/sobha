import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db/connection';

// GET /api/leads/statistics - Get lead statistics
export async function GET(request: NextRequest) {
  try {
    // Get total leads
    const totalResult = await query('SELECT COUNT(*) as total FROM leads');
    const total = parseInt(totalResult.rows[0].total);

    // Get today's leads
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayResult = await query(
      'SELECT COUNT(*) as today FROM leads WHERE created_at >= $1',
      [todayStart]
    );
    const today = parseInt(todayResult.rows[0].today);

    // Get leads by status
    const statusResult = await query(
      `SELECT status, COUNT(*) as count 
       FROM leads 
       GROUP BY status`
    );

    const byStatus: Record<string, number> = {};
    statusResult.rows.forEach((row) => {
      byStatus[row.status] = parseInt(row.count);
    });

    return NextResponse.json({
      success: true,
      statistics: {
        total,
        today,
        byStatus,
      },
    });
  } catch (error: any) {
    console.error('Error fetching statistics:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Server error while fetching statistics',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}
