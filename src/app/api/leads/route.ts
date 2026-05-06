import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { z } from 'zod';

// Rate limiting in-memory store
const rateLimitMap = new Map<string, number>();
const RATE_LIMIT_WINDOW = 5 * 60 * 1000; // 5 minutes

// Zod schema for lead submission
const leadSchema = z.object({
  firstName: z.string().min(1, 'Le prénom est requis').max(100),
  lastName: z.string().min(1, 'Le nom est requis').max(100),
  email: z.string().email('Email invalide'),
  phone: z.string().max(30).optional(),
  country: z.string().max(100).optional(),
  currentStatus: z.string().max(100).optional(),
  businessActivity: z.string().max(500).optional(),
  revenueRange: z.string().max(100).optional(),
  countriesOfOperation: z.string().max(500).optional(),
  objectives: z.array(z.string()).default([]),
  timeline: z.string().max(100).optional(),
  budgetRange: z.string().max(100).optional(),
  message: z.string().max(5000).optional(),
  consent: z.boolean().refine(v => v === true, 'Le consentement est requis'),
  honeypot: z.string().max(0).default(''),
});

// GET: List leads (for admin, no auth for simplicity)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');
    const status = searchParams.get('status');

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
    console.error('Error fetching leads:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// POST: Create new lead
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Anti-spam: honeypot check
    if (body.honeypot && body.honeypot.length > 0) {
      // Silently accept to not reveal spam detection
      return NextResponse.json({ success: true });
    }

    // Rate limiting: check if same email submitted recently
    const now = Date.now();
    const lastSubmission = rateLimitMap.get(body.email);
    if (lastSubmission && now - lastSubmission < RATE_LIMIT_WINDOW) {
      return NextResponse.json(
        { error: 'Soumission trop fréquente. Veuillez réessayer dans quelques minutes.' },
        { status: 429 }
      );
    }

    // Validate with Zod
    const validated = leadSchema.parse(body);

    // Update rate limit
    rateLimitMap.set(validated.email, now);

    // Clean up old entries from rate limit map
    for (const [key, timestamp] of rateLimitMap.entries()) {
      if (now - timestamp > RATE_LIMIT_WINDOW) {
        rateLimitMap.delete(key);
      }
    }

    // Get client IP hash for tracking
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    const ipHash = Buffer.from(ip).toString('base64').slice(0, 64);

    // Store in database
    const lead = await db.lead.create({
      data: {
        firstName: validated.firstName,
        lastName: validated.lastName,
        email: validated.email,
        phone: validated.phone,
        country: validated.country,
        currentStatus: validated.currentStatus,
        businessActivity: validated.businessActivity,
        revenueRange: validated.revenueRange,
        countriesOfOperation: validated.countriesOfOperation,
        objectives: JSON.stringify(validated.objectives),
        timeline: validated.timeline,
        budgetRange: validated.budgetRange,
        message: validated.message,
        consent: validated.consent,
        ipHash,
      },
    });

    return NextResponse.json({ success: true, leadId: lead.id });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Données invalides', details: error.errors },
        { status: 400 }
      );
    }
    console.error('Error creating lead:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
