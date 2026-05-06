import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { z } from 'zod';

// Zod schema for case study
const caseStudySchema = z.object({
  slug: z.string().min(1).max(200),
  title: z.string().min(1).max(300),
  summary: z.string().max(2000).optional(),
  initialSituation: z.string().default(''),
  objective: z.string().default(''),
  strategy: z.string().default(''),
  structureImplemented: z.string().default(''),
  result: z.string().default(''),
  complianceNote: z.string().default(''),
  published: z.boolean().default(false),
});

// GET: List all case studies
export async function GET() {
  try {
    const studies = await db.caseStudy.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ studies });
  } catch (error) {
    console.error('Error fetching case studies:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// POST: Create new case study
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = caseStudySchema.parse(body);

    const study = await db.caseStudy.create({
      data: validated,
    });

    return NextResponse.json({ success: true, study });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Données invalides', details: error.errors },
        { status: 400 }
      );
    }
    console.error('Error creating case study:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// PUT: Update case study
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.id) {
      return NextResponse.json({ error: 'ID requis' }, { status: 400 });
    }

    const { id, ...updateData } = body;
    const validated = caseStudySchema.partial().parse(updateData);

    const study = await db.caseStudy.update({
      where: { id },
      data: validated,
    });

    return NextResponse.json({ success: true, study });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Données invalides', details: error.errors },
        { status: 400 }
      );
    }
    console.error('Error updating case study:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// DELETE: Delete case study
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID requis' }, { status: 400 });
    }

    await db.caseStudy.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting case study:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
