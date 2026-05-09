import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET: Dashboard statistics
export async function GET() {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    // Total leads
    const totalLeads = await db.lead.count();

    // Leads this month
    const leadsThisMonth = await db.lead.count({
      where: { createdAt: { gte: startOfMonth } },
    });

    // Leads by status
    const leadsByStatusRaw = await db.lead.groupBy({
      by: ['status'],
      _count: { status: true },
    });
    const leadsByStatus = leadsByStatusRaw.map(item => ({
      status: item.status,
      count: item._count.status,
    }));

    // Conversion rate: (Qualified + Audit planifié + Client) / total
    const clientCount = await db.lead.count({
      where: {
        status: { in: ['Qualifié', 'Audit planifié', 'Client'] },
      },
    });
    const conversionRate = totalLeads > 0
      ? Math.round((clientCount / totalLeads) * 100)
      : 0;

    // Most common objectives (parse JSON objectives field)
    const allLeads = await db.lead.findMany({
      select: { objectives: true },
    });

    const objectiveCounts: Record<string, number> = {};
    for (const lead of allLeads) {
      try {
        const objectives: string[] = JSON.parse(lead.objectives);
        for (const obj of objectives) {
          objectiveCounts[obj] = (objectiveCounts[obj] || 0) + 1;
        }
      } catch {
        // Skip malformed JSON
      }
    }

    const mostCommonObjectives = Object.entries(objectiveCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));

    // Recent leads (last 10)
    const recentLeads = await db.lead.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
    });

    return NextResponse.json({
      totalLeads,
      leadsThisMonth,
      conversionRate,
      leadsByStatus,
      mostCommonObjectives,
      recentLeads,
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
