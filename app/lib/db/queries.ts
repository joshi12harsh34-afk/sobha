import { query } from './connection';

/**
 * Lead Retrieval Queries
 */
export async function getLeadByPhone(phone: string) {
    const result = await query(
        `SELECT * FROM leads WHERE phone = $1 ORDER BY created_at DESC LIMIT 1`,
        [phone]
    );
    return result.rows[0] || null;
}

/**
 * Lead Creation & Update Queries
 */
export async function createLead(data: {
    name: string;
    email?: string | null;
    phone: string;
    projectInterested: string;
    message?: string | null;
    ipAddress?: string;
    userAgent?: string;
    source?: string;
}) {
    return await query(
        `INSERT INTO leads 
     (name, email, phone, project_interested, message, ip_address, user_agent, source, status, submitted_count)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     RETURNING *`,
        [
            data.name,
            data.email || null,
            data.phone,
            data.projectInterested,
            data.message || null,
            data.ipAddress || 'unknown',
            data.userAgent || 'unknown',
            data.source || 'Website',
            'new',
            1,
        ]
    );
}

/**
 * Upsert Lead (Full Form Submission)
 * Consolidates all form submissions into the LEADS table
 */
export async function upsertLead(data: {
    name: string;
    phone: string;
    projectInterested: string;
    email?: string | null;
    ipAddress?: string;
    userAgent?: string;
    source?: string;
}) {
    // 1. Check for existing lead
    const existingLead = await getLeadByPhone(data.phone);
    let lead;
    const isExisting = !!existingLead;

    if (existingLead) {
        // Update existing lead with full info and increment count
        const newCount = (existingLead.submitted_count || 1) + 1;
        const result = await query(
            `UPDATE leads 
             SET name = $1, email = $2, project_interested = $3, ip_address = $4, user_agent = $5, source = $6, submitted_count = $7, updated_at = CURRENT_TIMESTAMP
             WHERE phone = $8
             RETURNING *`,
            [
                data.name,
                data.email || existingLead.email,
                data.projectInterested,
                data.ipAddress || existingLead.ip_address,
                data.userAgent || existingLead.user_agent,
                data.source || existingLead.source,
                newCount,
                data.phone
            ]
        );
        lead = result.rows[0];
    } else {
        // Create new lead
        const result = await createLead(data);
        lead = result.rows[0];
    }

    return { lead, isExisting, submittedCount: lead.submitted_count };
}

/**
 * Quick Save Lead (Save just phone number)
 */
export async function quickSaveLead(phone: string, metadata: {
    name?: string;
    ipAddress?: string;
    userAgent?: string;
    source?: string;
    pathname?: string;
}) {
    // Check if phone already exists
    const existing = await getLeadByPhone(phone);

    if (existing) {
        // If existing lead has default name but we now have a real name, update it
        if ((existing.name === 'Interested Prospect' || !existing.name) && metadata.name) {
            await query(
                `UPDATE leads SET name = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2`,
                [metadata.name, existing.id]
            );
            existing.name = metadata.name;
        }
        return existing;
    }

    const result = await query(
        `INSERT INTO leads 
     (name, phone, ip_address, user_agent, source, status, project_interested)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
        [metadata.name || 'Interested Prospect', phone, metadata.ipAddress || 'unknown', metadata.userAgent || 'unknown', metadata.source || 'Quick Save', 'new', 'General']
    );
    return result.rows[0];
}

/**
 * Delete Lead
 */
export async function deleteLead(phone: string) {
    return await query(`DELETE FROM leads WHERE phone = $1`, [phone]);
}

/**
 * Tracking Queries
 */
export async function saveActivity(data: {
    eventType: string;
    eventName: string;
    pageUrl: string;
    pathname: string;
    ipAddress: string;
    userAgent: string;
    metadata?: any;
}) {
    return await query(
        `INSERT INTO user_activity 
     (event_type, event_name, page_url, pathname, ip_address, user_agent, metadata)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id`,
        [
            data.eventType,
            data.eventName,
            data.pageUrl,
            data.pathname,
            data.ipAddress,
            data.userAgent,
            JSON.stringify(data.metadata || {}),
        ]
    );
}
