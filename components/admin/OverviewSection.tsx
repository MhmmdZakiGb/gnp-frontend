'use client';

import React from 'react';
import {
  ArrowRight,
  Calendar as CalendarIcon,
  CheckCircle2,
  ClipboardList,
  Clock,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { BookingSubmission } from '@/lib/types/booking';
import { CLAY_CARD, CLAY_PILL_LIGHT, CLAY_PILL_PRIMARY, CLAY_SOFT, STATUS_CONFIG } from './clay';
import { AdminTabKey } from './AdminSidebar';

interface OverviewSectionProps {
  bookings: BookingSubmission[];
  totalUnits: number;
  currentRole: 'admin' | 'owner';
  onNavigateTab: (tab: AdminTabKey) => void;
  onSelectBooking: (booking: BookingSubmission) => void;
}

export function OverviewSection({
  bookings,
  totalUnits,
  currentRole,
  onNavigateTab,
  onSelectBooking,
}: OverviewSectionProps) {
  const totalPengajuan = bookings.length;
  const menungguPemeriksaan = bookings.filter(
    (b) => b.status === 'Diajukan' || b.status === 'Diperiksa' || b.status === 'Perlu Konfirmasi'
  ).length;
  const menungguApproval = bookings.filter((b) => b.status === 'Menunggu Approval').length;
  const disetujuiCount = bookings.filter(
    (b) => b.status === 'Disetujui' || b.status === 'Selesai'
  ).length;

  const kpiCards = [
    {
      label: 'Total Pengajuan',
      value: totalPengajuan,
      sub: 'Semua pengajuan masuk',
      icon: <ClipboardList className="h-5 w-5 text-[#855300]" />,
      accent: 'bg-[#f59e0b]/15',
    },
    {
      label: 'Menunggu Pemeriksaan',
      value: menungguPemeriksaan,
      sub: 'Perlu verifikasi admin',
      icon: <Clock className="h-5 w-5 text-sky-700" />,
      accent: 'bg-sky-500/15',
    },
    {
      label: 'Menunggu Approval Owner',
      value: menungguApproval,
      sub: 'Siap ditetapkan harga',
      icon: <ShieldCheck className="h-5 w-5 text-violet-700" />,
      accent: 'bg-violet-500/15',
    },
    {
      label: 'Unit Aktif / Tersedia',
      value: totalUnits,
      sub: `${disetujuiCount} pengajuan disetujui`,
      icon: <Truck className="h-5 w-5 text-emerald-700" />,
      accent: 'bg-emerald-500/15',
    },
  ];

  const recentBookings = bookings.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Top Command & Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className={`${CLAY_PILL_PRIMARY} px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.55px]`}>
              GNP OPERASIONAL
            </span>
            <span className="flex items-center gap-1.5 text-[13px] text-[#5c5044]">
              <span className="h-2 w-2 rounded-full bg-[#d97706]" />
              Operasional Berjalan
            </span>
          </div>
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#1f1912]">
            Ringkasan Operasional
          </h1>
          <p className="mt-1 text-sm text-[#5c5044]">
            Ikhtisar pergerakan armada alat berat, pengajuan sewa, dan status persetujuan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className={`${CLAY_PILL_LIGHT} flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-[#1f1912]`}>
            <CalendarIcon className="h-4 w-4 text-[#855300]" />
            <span>
              {new Date().toLocaleDateString('id-ID', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('bookings')}
            className={`${CLAY_PILL_PRIMARY} flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold hover:brightness-110 transition`}
          >
            <span>{currentRole === 'owner' ? 'Buka Panel Approval' : 'Kelola Pengajuan'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {kpiCards.map((card) => (
          <div key={card.label} className={`${CLAY_CARD} p-6 flex flex-col justify-between gap-4`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5c5044]">
                {card.label}
              </span>
              <div className={`h-10 w-10 rounded-[14px] ${card.accent} flex items-center justify-center`}>
                {card.icon}
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#1f1912]">{card.value}</p>
              <p className="mt-1 text-xs text-[#5c5044]">{card.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Bookings Table */}
      <div className={`${CLAY_CARD} p-6`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-bold text-[#1f1912]">Pengajuan Sewa Terbaru</h2>
            <p className="text-xs text-[#5c5044]">
              Klik baris pengajuan untuk melihat detail dan memproses status.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('bookings')}
            className={`${CLAY_SOFT} px-4 py-2 text-xs font-semibold text-[#855300] hover:brightness-95 transition`}
          >
            Lihat Semua ({bookings.length})
          </button>
        </div>

        {recentBookings.length === 0 ? (
          <div className={`${CLAY_SOFT} p-8 text-center text-sm text-[#5c5044]`}>
            Belum ada pengajuan sewa yang masuk.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#e5d9cb] text-[11px] font-semibold uppercase tracking-wider text-[#5c5044]">
                  <th className="pb-3 pr-4">Kode</th>
                  <th className="pb-3 pr-4">Pelanggan</th>
                  <th className="pb-3 pr-4">Unit</th>
                  <th className="pb-3 pr-4">Periode</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5d9cb]/60">
                {recentBookings.map((b) => {
                  const cfg = STATUS_CONFIG[b.status] ?? STATUS_CONFIG['Diajukan'];
                  return (
                    <tr
                      key={b.id}
                      onClick={() => {
                        onSelectBooking(b);
                        onNavigateTab('bookings');
                      }}
                      className="cursor-pointer hover:bg-[#f5efe8]/70 transition"
                    >
                      <td className="py-3.5 pr-4 font-bold text-[#855300] whitespace-nowrap">
                        {b.bookingCode}
                      </td>
                      <td className="py-3.5 pr-4">
                        <p className="font-semibold text-[#1f1912]">{b.clientName}</p>
                        <p className="text-xs text-[#5c5044]">{b.clientCompany || b.clientPhone}</p>
                      </td>
                      <td className="py-3.5 pr-4 text-[#1f1912] font-medium">
                        {b.unitName}
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-[#5c5044] whitespace-nowrap">
                        {b.startDate} ({b.durationShift} shift)
                      </td>
                      <td className="py-3.5 pr-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${cfg.bg} ${cfg.color}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                          {cfg.label}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#855300]">
                          Detail <CheckCircle2 className="h-3.5 w-3.5" />
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
