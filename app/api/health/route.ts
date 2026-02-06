import { NextResponse } from 'next/server';
import { testConnection } from '@/lib/db/connection';

// GET /api/health - Health check endpoint
export async function GET() {
  try {
    const dbConnected = await testConnection();

    return NextResponse.json({
      success: true,
      message: 'Server is running',
      timestamp: new Date().toISOString(),
      database: dbConnected ? 'connected' : 'disconnected',
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: 'Health check failed',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}
