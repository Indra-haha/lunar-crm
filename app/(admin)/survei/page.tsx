import React, { Suspense } from 'react';
import { connection } from 'next/server';
import SurveyDashboardClient from './SurveyDashboardClient';
import { GET } from '@/app/api/survei/route';
import { getSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function SurveiPage() {
  await connection();
  const session = await getSession();
  const res = await GET();
  const data = await res.json();

  return (
    <Suspense fallback={<div className="p-8 text-slate-text-muted">Memuat data survei kepuasan...</div>}>
      <SurveyDashboardClient initialData={data} userRole={session?.role} />
    </Suspense>
  );
}
