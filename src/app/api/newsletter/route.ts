import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { z } from 'zod';

// Simple in-memory rate limiting
const rateLimitMap = new Map<string, number>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute

// Zod schema for newsletter subscription
const newsletterSchema = z.object({
  email: z.string().email('Adresse email invalide'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Anti-spam: honeypot check
    if (body.honeypot && body.honeypot.length > 0) {
      return NextResponse.json({ success: true });
    }

    // Rate limiting by IP
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    const now = Date.now();
    const lastSubmission = rateLimitMap.get(ip);
    if (lastSubmission && now - lastSubmission < RATE_LIMIT_WINDOW) {
      return NextResponse.json(
        { error: 'Soumission trop fréquente. Veuillez réessayer dans quelques instants.' },
        { status: 429 }
      );
    }

    // Validate with Zod
    const validated = newsletterSchema.parse(body);

    // Update rate limit
    rateLimitMap.set(ip, now);

    // Clean up old rate limit entries
    for (const [key, timestamp] of rateLimitMap.entries()) {
      if (now - timestamp > RATE_LIMIT_WINDOW) {
        rateLimitMap.delete(key);
      }
    }

    // Save to database (ignore duplicate emails)
    try {
      await db.newsletterSubscriber.create({
        data: {
          email: validated.email,
        },
      });
    } catch {
      // Unique constraint violation — email already subscribed
      return NextResponse.json({ success: true, message: 'Vous êtes déjà inscrit à notre newsletter.' });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Données invalides', details: error.errors },
        { status: 400 }
      );
    }
    console.error('Error subscribing to newsletter:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
