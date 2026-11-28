import { NextResponse } from 'next/server';
import { eq, desc } from 'drizzle-orm';
import { connectToDatabase, db } from '@/lib/db';
import { customerFeedbacks, orders, customers } from '@/lib/schema';

export const dynamic = 'force-dynamic';

export interface SurveiFeedback {
  id: string;
  orderCode: string;
  customerName: string;
  socialHandle: string;
  city: string;
  avatarUrl: string;
  productName: string;
  rating: number;
  comment: string;
  isPinnedForSocial: boolean;
  createdAt: string;
}

export interface SurveiRatingBucket {
  rating: number;
  count: number;
  percentage: number;
}

export interface SurveiTrendPoint {
  label: string;
  count: number;
  avgRating: number;
}

export interface SurveiGroupItem {
  name: string;
  count: number;
  avgRating: number;
}

export interface SurveiSummary {
  totalResponses: number;
  avgRating: number;
  satisfactionRate: number;
  followUpRate: number;
  pinnedCount: number;
  ratingDistribution: SurveiRatingBucket[];
  trend: SurveiTrendPoint[];
  byProduct: SurveiGroupItem[];
  byCity: SurveiGroupItem[];
}

export interface SurveiDashboardData {
  summary: SurveiSummary;
  feedbacks: SurveiFeedback[];
  generatedAt: string;
}

export async function GET() {
  try {
    await connectToDatabase();

    const rows = await db
      .select({
        feedback: customerFeedbacks,
        order: {
          id: orders.id,
          orderCode: orders.orderCode,
          productName: orders.productName,
        },
        customer: {
          id: customers.id,
          fullName: customers.fullName,
          socialHandle: customers.socialHandle,
          city: customers.city,
          avatarUrl: customers.avatarUrl,
        },
      })
      .from(customerFeedbacks)
      .leftJoin(orders, eq(customerFeedbacks.orderId, orders.id))
      .leftJoin(customers, eq(orders.customerId, customers.id))
      .orderBy(desc(customerFeedbacks.createdAt));

    const feedbacks: SurveiFeedback[] = rows.map((row) => ({
      id: row.feedback.id,
      orderCode: row.order?.orderCode || 'LUN-ORD',
      customerName: row.customer?.fullName || row.feedback.customerName || 'Pelanggan Lunarchivve',
      socialHandle: row.customer?.socialHandle || row.feedback.socialHandle || '@customer',
      city: row.customer?.city || row.feedback.city || 'Jakarta',
      avatarUrl: row.customer?.avatarUrl || row.feedback.avatarUrl || '',
      productName: row.order?.productName || 'Merchandise Kustom Studio',
      rating: row.feedback.rating,
      comment: row.feedback.comment,
      isPinnedForSocial: row.feedback.isPinnedForSocial,
      createdAt: row.feedback.createdAt.toISOString(),
    }));

    const totalResponses = feedbacks.length;
    const percentage = (value: number) =>
      totalResponses === 0 ? 0 : Number(((value / totalResponses) * 100).toFixed(1));
    const ratingCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let ratingTotal = 0;

    for (const feedback of feedbacks) {
      ratingCounts[feedback.rating] = (ratingCounts[feedback.rating] || 0) + 1;
      ratingTotal += feedback.rating;
    }

    const satisfiedCount = feedbacks.filter((feedback) => feedback.rating >= 4).length;
    const followUpCount = feedbacks.filter((feedback) => feedback.rating <= 3).length;
    const pinnedCount = feedbacks.filter((feedback) => feedback.isPinnedForSocial).length;

    const monthFormatter = new Intl.DateTimeFormat('id-ID', { month: 'short' });
    const now = new Date();
    const months = Array.from({ length: 6 }, (_, index) => {
      const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
      return {
        key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`,
        label: monthFormatter.format(date),
      };
    });

    const trend: SurveiTrendPoint[] = months.map((month) => {
      const items = feedbacks.filter((feedback) => {
        const createdAt = new Date(feedback.createdAt);
        const key = `${createdAt.getFullYear()}-${String(createdAt.getMonth() + 1).padStart(2, '0')}`;
        return key === month.key;
      });
      const total = items.reduce((acc, item) => acc + item.rating, 0);

      return {
        label: month.label,
        count: items.length,
        avgRating: items.length === 0 ? 0 : Number((total / items.length).toFixed(2)),
      };
    });

    const groupFeedbacks = (field: 'productName' | 'city'): SurveiGroupItem[] => {
      const grouped = new Map<string, { count: number; total: number }>();
      for (const feedback of feedbacks) {
        const name = feedback[field] || 'Lainnya';
        const current = grouped.get(name) || { count: 0, total: 0 };
        current.count += 1;
        current.total += feedback.rating;
        grouped.set(name, current);
      }

      return Array.from(grouped.entries())
        .map(([name, value]) => ({
          name,
          count: value.count,
          avgRating: Number((value.total / value.count).toFixed(2)),
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);
    };

    const summary: SurveiSummary = {
      totalResponses,
      avgRating: totalResponses === 0 ? 0 : Number((ratingTotal / totalResponses).toFixed(2)),
      satisfactionRate: percentage(satisfiedCount),
      followUpRate: percentage(followUpCount),
      pinnedCount,
      ratingDistribution: [5, 4, 3, 2, 1].map((rating) => ({
        rating,
        count: ratingCounts[rating],
        percentage: percentage(ratingCounts[rating]),
      })),
      trend,
      byProduct: groupFeedbacks('productName'),
      byCity: groupFeedbacks('city'),
    };

    return NextResponse.json({
      summary,
      feedbacks,
      generatedAt: new Date().toISOString(),
    } satisfies SurveiDashboardData);
  } catch (error) {
    console.error('Gagal memuat data survei:', error);
    return NextResponse.json({ error: 'Gagal memuat data survei.' }, { status: 500 });
  }
}
