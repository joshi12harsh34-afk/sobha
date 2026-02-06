import { NextRequest, NextResponse } from 'next/server';
import { quickSaveLead } from '@/lib/db/queries';

function getRequestMetadata(request: NextRequest) {
    const ipAddress =
        request.headers.get('x-forwarded-for')?.split(',')[0] ||
        request.headers.get('x-real-ip') ||
        'unknown';
    const userAgent = request.headers.get('user-agent') || 'unknown';
    const pathname = request.headers.get('referer') ? new URL(request.headers.get('referer')!).pathname : '/';
    return { ipAddress, userAgent, pathname };
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { phone, name } = body;

        if (!phone || !/^[0-9]{10}$/.test(phone)) {
            return NextResponse.json(
                { success: false, message: 'Valid 10-digit phone number is required' },
                { status: 400 }
            );
        }

        const { ipAddress, userAgent, pathname } = getRequestMetadata(request);

        const lead = await quickSaveLead(phone, {
            name,
            ipAddress,
            userAgent,
            source: 'Blur Auto-Save',
            pathname,
        });

        return NextResponse.json(
            {
                success: true,
                message: 'Lead partial info saved',
                leadId: lead.id,
            },
            { status: 201 }
        );
    } catch (error: any) {
        console.error('Error in quick-save lead:', error);
        return NextResponse.json(
            {
                success: false,
                message: 'Server error while quick-saving lead',
                error: process.env.NODE_ENV === 'development' ? error.message : undefined,
            },
            { status: 500 }
        );
    }
}
