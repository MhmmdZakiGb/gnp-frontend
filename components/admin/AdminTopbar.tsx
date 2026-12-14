'use client';

import React from 'react';
import { LogOut, Menu, RefreshCw, Shield, User } from 'lucide-react';
import { AuthUser } from '@/lib/api';
import { CLAY_PILL_LIGHT, CLAY_PILL_PRIMARY } from './clay';

interface AdminTopbarProps {
  authUser: AuthUser;
  currentRole: 'admin' | 'owner';
  isLoading: boolean;
  onRefresh: () => void;
  onLogout: () => void;
  onOpenMobileMenu: () => void;
}

export function AdminTopbar({
  authUser,
  currentRole,
  isLoading,
  onRefresh,
  onLogout,
  onOpenMobileMenu,
}: AdminTopbarProps) {
  const isOwner = currentRole === 'owner';

  return (
    <header className="sticky top-0 z-20 h-20 bg-[#f2ede7]/85 backdrop-blur-md border-b border-[#e5d9cb]/70 px-4 sm:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className={`lg:hidden ${CLAY_PILL_LIGHT} p-2.5 text-[#1f1912]`}
          aria-label="Buka menu navigasi"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden sm:flex items-center gap-2.5">
          <span className={`${CLAY_PILL_PRIMARY} px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.55px]`}>
            GNP INTERNAL
          </span>
          <span className="flex items-center gap-1.5 text-xs font-medium text-[#5c5044]">
            <span className="h-2 w-2 rounded-full bg-[#d97706]" />
            Semarang Barat
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading}
          className={`${CLAY_PILL_LIGHT} flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-[#1f1912] hover:brightness-95 transition disabled:opacity-60`}
        >
          <RefreshCw className={`h-4 w-4 text-[#855300] ${isLoading ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline">Refresh</span>
        </button>

        <div className="hidden md:flex items-center gap-2.5 pl-2">
          <img
            src={isOwner ? '/images/avatar-admin.jpg' : '/images/avatar-owner.jpg'}
            alt={authUser.nama}
            className="h-9 w-9 rounded-full object-cover shrink-0 shadow-[0px_6px_14px_-3px_rgba(133,83,0,0.3)]"
          />
          <div className="leading-tight">
            <p className="text-[13px] font-semibold text-[#1f1912]">{authUser.nama}</p>
            <p className="text-[11px] text-[#5c5044]">
              {isOwner ? 'Owner / Pimpinan' : 'Admin Operasional'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className={`${CLAY_PILL_LIGHT} flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-red-700 hover:bg-red-50 transition`}
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Keluar</span>
        </button>
      </div>
    </header>
  );
}
