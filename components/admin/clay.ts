import React from 'react';
import { BookingStatus } from '@/lib/types/booking';

export const CLAY_CARD =
  'bg-[#faf6f2] rounded-[24px] shadow-[0px_18px_36px_-8px_rgba(133,83,0,0.13),0px_8px_16px_-4px_rgba(133,83,0,0.08),inset_4px_4px_10px_0px_rgba(255,255,255,0.95),inset_-5px_-5px_12px_0px_rgba(214,198,180,0.45)]';

export const CLAY_SOFT =
  'bg-[#f5efe8] rounded-[16px] shadow-[0px_5px_12px_-3px_rgba(133,83,0,0.09),inset_2px_2px_5px_0px_rgba(255,255,255,0.92),inset_-3px_-3px_6px_0px_rgba(214,198,180,0.4)]';

export const CLAY_PILL_LIGHT =
  'bg-[#faf6f2] rounded-full shadow-[0px_8px_16px_-4px_rgba(133,83,0,0.12),inset_2px_2px_5px_0px_rgba(255,255,255,0.95),inset_-3px_-3px_6px_0px_rgba(214,198,180,0.45)]';

export const CLAY_PILL_PRIMARY =
  'bg-[#855300] text-white rounded-full shadow-[0px_10px_20px_-4px_rgba(133,83,0,0.28),inset_2px_3px_6px_0px_rgba(255,255,255,0.45),inset_-3px_-4px_8px_0px_rgba(80,45,0,0.28)]';

export const CLAY_PILL_AMBER =
  'bg-[#f59e0b] text-[#0f172a] rounded-full shadow-[0px_10px_20px_-4px_rgba(133,83,0,0.28),inset_2px_3px_6px_0px_rgba(255,255,255,0.45),inset_-3px_-4px_8px_0px_rgba(80,45,0,0.28)]';

export const CLAY_INPUT =
  'w-full rounded-[16px] bg-[#f5efe8] px-4 py-3 text-sm text-[#1f1912] placeholder-[#5c5044]/60 shadow-[inset_2px_2px_5px_0px_rgba(214,198,180,0.55),inset_-2px_-2px_5px_0px_rgba(255,255,255,0.9)] border border-transparent focus:border-[#f59e0b] focus:bg-[#faf6f2] focus:outline-none transition';

export const STATUS_CONFIG: Record<
  BookingStatus,
  { label: string; color: string; bg: string; dot: string }
> = {
  Diajukan: {
    label: 'Baru Masuk',
    color: 'text-sky-800',
    bg: 'bg-sky-50 border-sky-200',
    dot: 'bg-sky-500',
  },
  Diperiksa: {
    label: 'Sedang Diproses',
    color: 'text-blue-800',
    bg: 'bg-blue-50 border-blue-200',
    dot: 'bg-blue-500',
  },
  'Perlu Konfirmasi': {
    label: 'Perlu Konfirmasi',
    color: 'text-orange-800',
    bg: 'bg-orange-50 border-orange-200',
    dot: 'bg-orange-500',
  },
  'Menunggu Approval': {
    label: 'Menunggu Approval',
    color: 'text-violet-800',
    bg: 'bg-violet-50 border-violet-200',
    dot: 'bg-violet-500',
  },
  Disetujui: {
    label: 'Disetujui',
    color: 'text-emerald-800',
    bg: 'bg-emerald-50 border-emerald-200',
    dot: 'bg-emerald-500',
  },
  Ditolak: {
    label: 'Ditolak',
    color: 'text-red-800',
    bg: 'bg-red-50 border-red-200',
    dot: 'bg-red-500',
  },
  Selesai: {
    label: 'Selesai',
    color: 'text-teal-800',
    bg: 'bg-teal-50 border-teal-200',
    dot: 'bg-teal-500',
  },
  Dibatalkan: {
    label: 'Dibatalkan',
    color: 'text-slate-600',
    bg: 'bg-slate-50 border-slate-200',
    dot: 'bg-slate-400',
  },
};
