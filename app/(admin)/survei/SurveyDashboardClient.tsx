'use client';

import React, { useMemo, useState, useTransition } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Filter,
  MapPin,
  Package,
  Pin,
  Search,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react';
import type {
  SurveiDashboardData,
  SurveiFeedback,
} from '@/app/api/survei/route';
import { formatDate } from '@/lib/formatters';

interface SurveyDashboardClientProps {
  initialData: SurveiDashboardData;
  userRole?: string | null;
}

type RatingFilter = 'all' | '5' | '4' | '3' | '2' | '1';
type StatusFilter = 'all' | 'pinned' | 'unpinned';
type SortOption = 'newest' | 'highest' | 'lowest';

export default function SurveyDashboardClient({ initialData, userRole }: SurveyDashboardClientProps) {
  const summary = initialData.summary;
  const isSuperAdmin = userRole === 'SUPER_ADMIN';
  const [feedbacks, setFeedbacks] = useState<SurveiFeedback[]>(initialData.feedbacks);
  const [pinnedCount, setPinnedCount] = useState(summary.pinnedCount);
  const [search, setSearch] = useState('');
  const [ratingFilter, setRatingFilter] = useState<RatingFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sort, setSort] = useState<SortOption>('newest');
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const filteredFeedbacks = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = feedbacks.filter((feedback) => {
      const matchesQuery =
        query === '' ||
        feedback.customerName.toLowerCase().includes(query) ||
        feedback.orderCode.toLowerCase().includes(query) ||
        feedback.comment.toLowerCase().includes(query) ||
        feedback.productName.toLowerCase().includes(query) ||
        feedback.city.toLowerCase().includes(query);
      const matchesRating = ratingFilter === 'all' || feedback.rating === Number(ratingFilter);
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'pinned' && feedback.isPinnedForSocial) ||
        (statusFilter === 'unpinned' && !feedback.isPinnedForSocial);
      return matchesQuery && matchesRating && matchesStatus;
    });

    return result.sort((a, b) => {
      if (sort === 'highest') return b.rating - a.rating;
      if (sort === 'lowest') return a.rating - b.rating;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [feedbacks, search, ratingFilter, statusFilter, sort]);

  const handleTogglePin = (feedbackId: string) => {
    if (!isSuperAdmin) {
      setNotice({
        type: 'error',
        text: 'Hanya Super Admin yang berwenang menyematkan ulasan untuk materi media sosial.',
      });
      return;
    }

    const previous = feedbacks;
    const optimistic = previous.map((feedback) =>
      feedback.id === feedbackId
        ? { ...feedback, isPinnedForSocial: !feedback.isPinnedForSocial }
        : feedback
    );
    setFeedbacks(optimistic);
    setPinnedCount(optimistic.filter((feedback) => feedback.isPinnedForSocial).length);
    setNotice(null);

    startTransition(async () => {
      try {
        const response = await fetch('/api/dashboard', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'toggle_pin', feedbackId }),
        });
        if (!response.ok) {
          throw new Error('Gagal memperbarui status sematan.');
        }
        const result = await response.json();
        setFeedbacks((current) =>
          current.map((feedback) =>
            feedback.id === feedbackId
              ? { ...feedback, isPinnedForSocial: result.isPinnedForSocial }
              : feedback
          )
        );
        setNotice({
          type: 'success',
          text: result.isPinnedForSocial
            ? 'Ulasan berhasil disematkan untuk materi media sosial.'
            : 'Sematan ulasan berhasil dilepas.',
        });
      } catch (error) {
        setFeedbacks(previous);
        setPinnedCount(previous.filter((feedback) => feedback.isPinnedForSocial).length);
        setNotice({
          type: 'error',
          text: error instanceof Error ? error.message : 'Gagal memperbarui status sematan.',
        });
      }
    });
  };

  const maxProductCount = Math.max(1, ...summary.byProduct.map((item) => item.count));
  const maxCityCount = Math.max(1, ...summary.byCity.map((item) => item.count));

  return (
    <div className="flex flex-col w-full">
      <section className="px-8 pt-6 pb-2 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-slate-text-muted text-xs">
            <Link href="/dashboard" className="hover:text-slate-text-primary transition-colors cursor-pointer">
              CRM
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-text-primary font-semibold">Survei &amp; Kepuasan Pelanggan</span>
            <span className="ml-1 px-2.5 py-0.5 rounded-full bg-surface-container text-primary text-[10px] uppercase tracking-wider font-bold">
              CSAT
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Link
              href="/form-survei"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container hover:bg-surface-container-high text-primary rounded-full text-xs font-bold transition-all border border-primary/20 cursor-pointer"
              title="Buka form kuesioner survei kepuasan pelanggan di tab baru"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Form Survei Publik (/form-survei)</span>
            </Link>
            <div className="flex items-center gap-2 text-channel-whatsapp-text text-xs bg-channel-whatsapp-surface px-3 py-1 rounded-full border border-channel-whatsapp-base/20 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-channel-whatsapp-base" />
              <span>Data Langsung dari Database CRM</span>
            </div>
          </div>
        </div>

        <div className="max-w-3xl">
          <h1 className="font-headline-xl text-2xl lg:text-3xl font-bold text-slate-text-primary tracking-tight">
            Dashboard Survei &amp; Kepuasan Pelanggan
          </h1>
          <p className="text-slate-text-secondary text-sm mt-1">
            Pantau skor CSAT, distribusi penilaian, tren respons, dan kelola testimoni pembeli untuk kebutuhan promosi studio.
          </p>
        </div>

        {notice && (
          <div
            className={`p-3.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${
              notice.type === 'success'
                ? 'bg-status-success-surface border-status-success-border text-status-success-text'
                : 'bg-status-danger-surface border-status-danger-border text-status-danger-text'
            }`}
          >
            {notice.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 shrink-0" />
            )}
            <span>{notice.text}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="ml-auto hover:opacity-70 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="bg-slate-card p-4 rounded-xl border border-slate-border shadow-xs flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-semibold text-slate-text-muted uppercase tracking-wider">
                  Skor CSAT Rata-rata
                </span>
                <div className="flex items-baseline gap-1 mt-1.5">
                  <span className="text-2xl font-bold text-slate-text-primary">
                    {summary.avgRating.toFixed(2)}
                  </span>
                  <span className="text-xs text-slate-text-secondary font-medium">/ 5.0</span>
                </div>
              </div>
              <div className="w-9 h-9 rounded-lg bg-tier-vip-surface flex items-center justify-center text-tier-vip-text">
                <Star className="w-4 h-4 fill-tier-vip-base text-tier-vip-base" />
              </div>
            </div>
            <div className="mt-3 pt-2.5 bg-slate-surface rounded-lg p-2 flex items-center justify-between text-[11px] border border-slate-border/50">
              <span className="font-bold text-primary bg-surface-container px-2 py-0.5 rounded-full">
                Target &gt; 4.50
              </span>
              <span className="text-slate-text-muted">{summary.totalResponses} ulasan</span>
            </div>
          </div>

          <div className="bg-slate-card p-4 rounded-xl border border-slate-border shadow-xs flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-semibold text-slate-text-muted uppercase tracking-wider">
                  Total Respons Survei
                </span>
                <div className="flex items-baseline gap-1 mt-1.5">
                  <span className="text-2xl font-bold text-slate-text-primary">
                    {summary.totalResponses}
                  </span>
                  <span className="text-xs text-slate-text-secondary font-medium">respons</span>
                </div>
              </div>
              <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 pt-2.5 bg-slate-surface rounded-lg p-2 flex items-center justify-between text-[11px] border border-slate-border/50">
              <span className="font-bold text-status-success-text">Terverifikasi</span>
              <span className="text-slate-text-muted">Dari pesanan PO</span>
            </div>
          </div>

          <div className="bg-slate-card p-4 rounded-xl border border-slate-border shadow-xs flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-semibold text-slate-text-muted uppercase tracking-wider">
                  Tingkat Kepuasan
                </span>
                <div className="flex items-baseline gap-1 mt-1.5">
                  <span className="text-2xl font-bold text-slate-text-primary">
                    {summary.satisfactionRate.toFixed(1)}%
                  </span>
                  <span className="text-xs text-slate-text-secondary font-medium">rating ≥ 4</span>
                </div>
              </div>
              <div className="w-9 h-9 rounded-lg bg-status-success-surface flex items-center justify-center text-status-success-text">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 pt-2.5 bg-slate-surface rounded-lg p-2 flex items-center justify-between text-[11px] border border-slate-border/50">
              <span className="font-bold text-status-success-text">Promotor</span>
              <span className="text-slate-text-muted">Target &gt; 85%</span>
            </div>
          </div>

          <div className="bg-slate-card p-4 rounded-xl border border-slate-border shadow-xs flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-semibold text-slate-text-muted uppercase tracking-wider">
                  Perlu Tindak Lanjut
                </span>
                <div className="flex items-baseline gap-1 mt-1.5">
                  <span className="text-2xl font-bold text-slate-text-primary">
                    {summary.followUpRate.toFixed(1)}%
                  </span>
                  <span className="text-xs text-slate-text-secondary font-medium">rating ≤ 3</span>
                </div>
              </div>
              <div className="w-9 h-9 rounded-lg bg-status-warning-surface flex items-center justify-center text-status-warning-text">
                <AlertTriangle className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 pt-2.5 bg-slate-surface rounded-lg p-2 flex items-center justify-between text-[11px] border border-slate-border/50">
              <span className="font-bold text-status-warning-text">Prioritas QA</span>
              <span className="text-slate-text-muted">Escalation</span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-slate-card p-6 rounded-2xl border border-slate-border shadow-xs flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
              <h2 className="text-base font-bold text-slate-text-primary">Tren Skor Kepuasan 6 Bulan</h2>
            </div>
            <p className="text-xs text-slate-text-muted mt-0.5">
              Rata-rata rating survei masuk berdasarkan bulan pembuatan ulasan
            </p>
          </div>

          <div className="w-full bg-slate-surface p-4 rounded-xl border border-slate-border relative">
            <div className="w-full border-b border-dashed border-tier-vip-base/60 my-1 relative">
              <span className="absolute -top-3 right-0 text-[10px] font-bold text-tier-vip-text bg-tier-vip-surface px-1.5 rounded">
                Target CSAT: 4.50
              </span>
            </div>
            <div className="grid grid-cols-6 gap-2 pt-6 items-end h-44">
              {summary.trend.map((point) => {
                const heightPercent = Math.min(100, Math.round((point.avgRating / 5) * 100));
                return (
                  <div key={point.label} className="flex flex-col items-center gap-2 h-full justify-end">
                    <span className="text-[11px] font-mono font-bold text-slate-text-primary">
                      {point.avgRating > 0 ? point.avgRating.toFixed(1) : '-'}
                    </span>
                    <div className="w-full max-w-[36px] bg-slate-card rounded-t-lg overflow-hidden border border-slate-border flex items-end h-28">
                      <div
                        className={`w-full rounded-t transition-all ${
                          point.avgRating >= 4.5
                            ? 'bg-status-success-base'
                            : point.avgRating >= 4
                              ? 'bg-primary-container'
                              : 'bg-status-warning-base'
                        }`}
                        style={{ height: `${heightPercent}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-slate-text-muted">{point.label}</span>
                    <span className="text-[10px] text-slate-text-muted">{point.count} respon</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-text-muted pt-1 border-t border-slate-border">
            <span>Sumber: tabel customer_feedbacks</span>
            <span className="text-primary font-bold">Diperbarui {formatDate(initialData.generatedAt)}</span>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-card p-6 rounded-2xl border border-slate-border shadow-xs flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-tier-vip-base" />
              <h2 className="text-base font-bold text-slate-text-primary">Distribusi Rating</h2>
            </div>
            <p className="text-xs text-slate-text-muted mt-0.5">
              Komposisi penilaian bintang dari seluruh respons survei
            </p>
          </div>

          <div className="flex flex-col gap-3.5">
            {summary.ratingDistribution.map((bucket) => (
              <div key={bucket.rating} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-text-primary flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 fill-tier-vip-base text-tier-vip-base" />
                    {bucket.rating} Bintang
                  </span>
                  <span className="font-bold text-slate-text-primary">
                    {bucket.count} · {bucket.percentage.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-slate-surface rounded-full h-2 overflow-hidden border border-slate-border">
                  <div
                    className={`h-2 rounded-full ${
                      bucket.rating >= 4 ? 'bg-tier-vip-base' : 'bg-status-warning-base'
                    }`}
                    style={{ width: `${bucket.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-surface-container-low rounded-xl border border-slate-border flex items-center gap-2.5">
            <Star className="w-5 h-5 text-tier-vip-base shrink-0 fill-tier-vip-base" />
            <p className="text-[11px] text-slate-text-secondary leading-snug">
              <strong className="text-slate-text-primary">{pinnedCount} ulasan</strong> saat ini disematkan untuk konten promosi media sosial.
            </p>
          </div>
        </div>
      </section>

      <section className="px-8 pb-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-card rounded-2xl border border-slate-border shadow-xs p-6">
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-bold text-slate-text-primary">Produk dengan Ulasan Terbanyak</h2>
          </div>
          <div className="mt-4 space-y-3">
            {summary.byProduct.length === 0 ? (
              <p className="text-xs text-slate-text-muted">Belum ada ulasan masuk.</p>
            ) : (
              summary.byProduct.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-slate-text-primary font-semibold truncate">{item.name}</span>
                    <span className="text-slate-text-muted shrink-0 font-mono">
                      {item.count} · {item.avgRating.toFixed(2)}
                    </span>
                  </div>
                  <div className="w-full bg-slate-surface rounded-full h-1.5 overflow-hidden border border-slate-border">
                    <div
                      className="bg-primary-container h-1.5 rounded-full"
                      style={{ width: `${Math.round((item.count / maxProductCount) * 100)}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-slate-card rounded-2xl border border-slate-border shadow-xs p-6">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-bold text-slate-text-primary">Asal Kota Pelanggan</h2>
          </div>
          <div className="mt-4 space-y-3">
            {summary.byCity.length === 0 ? (
              <p className="text-xs text-slate-text-muted">Belum ada ulasan masuk.</p>
            ) : (
              summary.byCity.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-slate-text-primary font-semibold truncate">{item.name}</span>
                    <span className="text-slate-text-muted shrink-0 font-mono">
                      {item.count} · {item.avgRating.toFixed(2)}
                    </span>
                  </div>
                  <div className="w-full bg-slate-surface rounded-full h-1.5 overflow-hidden border border-slate-border">
                    <div
                      className="bg-channel-web-base h-1.5 rounded-full"
                      style={{ width: `${Math.round((item.count / maxCityCount) * 100)}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="px-8 pb-10">
        <div className="bg-slate-card rounded-2xl border border-slate-border shadow-xs p-6 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-border">
            <div>
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-primary-container" />
                <h2 className="text-lg font-bold text-slate-text-primary">Manajemen Ulasan &amp; Testimoni</h2>
              </div>
              <p className="text-xs text-slate-text-secondary mt-1 max-w-2xl">
                Telusuri masukan pelanggan, filter berdasarkan rating, dan sematkan testimoni terbaik untuk materi promosi.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-text-muted">Status Kurasi:</span>
              <span className="inline-flex items-center gap-1.5 font-bold text-primary bg-surface-container px-2.5 py-0.5 rounded-full">
                <Pin className="w-3.5 h-3.5" />
                <span>{pinnedCount} ulasan tersemat</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search className="w-4 h-4 text-slate-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari nama, kode pesanan, produk, kota, atau isi ulasan..."
                className="w-full pl-9 pr-3 py-2.5 bg-slate-surface border border-slate-border rounded-lg text-xs text-slate-text-primary placeholder:text-slate-text-muted focus:outline-none focus:border-primary-container transition-all"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold text-slate-text-muted flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" />
                Filter
              </span>
              <select
                value={ratingFilter}
                onChange={(event) => setRatingFilter(event.target.value as RatingFilter)}
                className="px-2.5 py-2 bg-slate-surface border border-slate-border rounded-lg text-xs font-semibold text-slate-text-primary focus:outline-none focus:border-primary-container cursor-pointer"
              >
                <option value="all">Semua rating</option>
                {[5, 4, 3, 2, 1].map((rating) => (
                  <option key={rating} value={String(rating)}>
                    {rating} bintang
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
                className="px-2.5 py-2 bg-slate-surface border border-slate-border rounded-lg text-xs font-semibold text-slate-text-primary focus:outline-none focus:border-primary-container cursor-pointer"
              >
                <option value="all">Semua status</option>
                <option value="pinned">Tersemat</option>
                <option value="unpinned">Belum tersemat</option>
              </select>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
                className="px-2.5 py-2 bg-slate-surface border border-slate-border rounded-lg text-xs font-semibold text-slate-text-primary focus:outline-none focus:border-primary-container cursor-pointer"
              >
                <option value="newest">Terbaru</option>
                <option value="highest">Rating tertinggi</option>
                <option value="lowest">Rating terendah</option>
              </select>
              <span className="text-[11px] font-bold text-slate-text-muted ml-1">
                {filteredFeedbacks.length} dari {feedbacks.length} ulasan
              </span>
            </div>
          </div>

          {filteredFeedbacks.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-text-muted border border-dashed border-slate-border rounded-xl">
              Tidak ada ulasan yang cocok dengan filter saat ini.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredFeedbacks.map((feedback) => (
                <div
                  key={feedback.id}
                  className={`p-4 rounded-xl border flex flex-col justify-between gap-3 shadow-xs transition-all ${
                    feedback.isPinnedForSocial
                      ? 'bg-slate-card border-primary/40 ring-1 ring-primary/20'
                      : 'bg-slate-surface border-slate-border hover:border-slate-border-strong'
                  }`}
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-border">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center font-bold text-xs text-primary border border-slate-border shrink-0">
                          {feedback.customerName.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-xs text-slate-text-primary truncate">
                            {feedback.customerName}
                          </span>
                          <span className="text-[10px] text-slate-text-muted truncate">
                            {feedback.socialHandle} · {feedback.city}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] font-bold text-primary bg-slate-card px-2 py-0.5 rounded border border-slate-border shrink-0">
                        {feedback.orderCode}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-tier-vip-base">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star
                            key={index}
                            className={`w-3.5 h-3.5 ${
                              index < feedback.rating
                                ? 'fill-tier-vip-base text-tier-vip-base'
                                : 'text-slate-border'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-semibold text-slate-text-muted truncate max-w-[140px]">
                        {feedback.productName}
                      </span>
                    </div>

                    <p className="text-xs text-slate-text-primary italic leading-relaxed">
                      &ldquo;{feedback.comment}&rdquo;
                    </p>
                    <span className="text-[10px] text-slate-text-muted">{formatDate(feedback.createdAt)}</span>
                  </div>

                  <div className="pt-2.5 border-t border-slate-border flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Pin
                        className={`w-3.5 h-3.5 ${
                          feedback.isPinnedForSocial ? 'text-primary' : 'text-slate-text-muted'
                        }`}
                      />
                      <span className="text-[11px] font-bold text-slate-text-secondary">
                        Pin ke Materi Medsos
                      </span>
                    </div>
                    <label
                      className={`relative inline-flex ${
                        isSuperAdmin && !isPending ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'
                      }`}
                      title={
                        isSuperAdmin
                          ? undefined
                          : 'Hanya Super Admin yang berwenang menyematkan ulasan'
                      }
                    >
                      <input
                        type="checkbox"
                        checked={feedback.isPinnedForSocial}
                        onChange={() => handleTogglePin(feedback.id)}
                        disabled={!isSuperAdmin || isPending}
                        className="sr-only peer"
                      />
                      <div className="w-8 h-4 bg-slate-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-primary-container" />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
