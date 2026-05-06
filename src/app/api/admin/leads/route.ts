import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { z } from 'zod';

// GET: List leads with optional status filter + notes support
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');
    const leadId = searchParams.get('leadId');

    // Get notes for a specific lead
    if (action === 'notes' && leadId) {
      const notes = await db.leadNote.findMany({
        where: { leadId },
        orderBy: { createdAt: 'desc' },
      });
      return NextResponse.json({ notes });
    }

    // Get single lead detail
    if (action === 'detail' && leadId) {
      const lead = await db.lead.findUnique({
        where: { id: leadId },
        include: { notes: { orderBy: { createdAt: 'desc' } } },
      });

      if (!lead) {
        return NextResponse.json({ error: 'Lead introuvable' }, { status: 404 });
      }

      return NextResponse.json({ lead });
    }

    // List leads with optional status filter
    const status = searchParams.get('status');
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');

    const where = status && status !== 'all' ? { status } : {};

    const leads = await db.lead.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: limit,
      skip: offset,
    });

    const total = await db.lead.count({ where });

    return NextResponse.json({ leads, total });
  } catch (error) {
    console.error('Error in admin leads GET:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// PUT: Update lead status or other fields
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.id) {
      return NextResponse.json({ error: 'ID requis' }, { status: 400 });
    }

    const { id, ...updateData } = body;

    // Only allow updating specific fields
    const allowedFields = ['status', 'firstName', 'lastName', 'email', 'phone', 'country', 'currentStatus', 'businessActivity', 'revenueRange', 'countriesOfOperation', 'objectives', 'timeline', 'budgetRange', 'message'];
    const cleanData: Record<string, unknown> = {};
    for (const key of allowedFields) {
      if (key in updateData) {
        cleanData[key] = updateData[key];
      }
    }

    const lead = await db.lead.update({
      where: { id },
      data: cleanData,
    });

    return NextResponse.json({ success: true, lead });
  } catch (error) {
    console.error('Error updating lead:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// POST: Add note to a lead
export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');

    // Add note
    if (action === 'add-note') {
      const body = await request.json();
      const { leadId, content } = body;

      if (!leadId || !content) {
        return NextResponse.json(
          { error: 'leadId et content requis' },
          { status: 400 }
        );
      }

      const noteSchema = z.object({
        leadId: z.string().min(1),
        content: z.string().min(1).max(5000),
      });

      const validated = noteSchema.parse({ leadId, content });

      const note = await db.leadNote.create({
        data: {
          content: validated.content,
          leadId: validated.leadId,
        },
      });

      return NextResponse.json({ success: true, note });
    }

    return NextResponse.json({ error: 'Action non reconnue' }, { status: 400 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Données invalides', details: error.errors },
        { status: 400 }
      );
    }
    console.error('Error in admin leads POST:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
