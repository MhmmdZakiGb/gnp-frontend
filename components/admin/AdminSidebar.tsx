'use client';

import React from 'react';
import {
  Calendar as CalendarIcon,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  Truck,
  User,
  Users,
  X,
} from 'lucide-react';
import { AuthUser } from '@/lib/api';
import { CLAY_CARD, CLAY_PILL_AMBER, CLAY_PILL_PRIMARY, CLAY_SOFT } from './clay';

export type AdminTabKey = 'overview' | 'bookings' | 'units' | 'calendar' | 'customers';

interface AdminSidebarProps {
  activeTab: AdminTabKey;
  setActiveTab: (tab: AdminTabKey) => void;
  currentRole: 'admin' | 'owner';
  authUser: AuthUser;
  bookingsCount: number;
  pendingApprovalCount: number;
  onLogout: () => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export function AdminSidebar({
  activeTab,
  setActiveTab,
  currentRole,
  authUser,
  bookingsCount,
  pendingApprovalCount,
  onLogout,
  mobileOpen,
  setMobileOpen,
}: AdminSidebarProps) {
  const isOwner = currentRole === 'owner';

  const navItems: Array<{
    key: AdminTabKey;
    label: string;
    icon: React.ReactNode;
    badge?: number | null;
    hidden?: boolean;
  }> = [
    {
      key: 'overview',
      label: 'Dashboard Ringkasan',
      icon: <LayoutDashboard className="h-[18px] w-[18px]" />,
    },
    {
      key: 'bookings',
      label: isOwner ? 'Approval & Harga' : 'Pengajuan Sewa',
      icon: isOwner ? (
        <ShieldCheck className="h-[18px] w-[18px]" />
      ) : (
        <ClipboardList className="h-[18px] w-[18px]" />
      ),
      badge: isOwner ? pendingApprovalCount : bookingsCount,
    },
    {
      key: 'units',
      label: 'Kelola Armada Alat',
      icon: <Truck className="h-[18px] w-[18px]" />,
    },
    {
      key: 'calendar',
      label: 'Jadwal & Kalender Sewa',
      icon: <CalendarIcon className="h-[18px] w-[18px]" />,
    },
    {
      key: 'customers',
      label: 'Database Pelanggan',
      icon: <Users className="h-[18px] w-[18px]" />,
      hidden: isOwner,
    },
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#faf6f2] px-4 py-6 rounded-r-[32px] shadow-[12px_0px_32px_-6px_rgba(133,83,0,0.11),inset_-4px_0px_12px_0px_rgba(214,198,180,0.35),inset_3px_0px_10px_0px_rgba(255,255,255,0.9)]">
      <div>
        {/* Brand Header */}
        <div className="px-2 pb-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-gnp.png"
                alt="CV Giri Nusa Persada"
                className="h-10 w-auto object-contain"
              />
              <div>
                <p className="text-[13px] font-bold tracking-tight text-[#1f1912] leading-tight">
                  CV GIRI NUSA PERSADA
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.5px] text-[#855300]">
                  HEAVY EQUIPMENT SEMARANG
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="lg:hidden rounded-full p-1.5 text-[#5c5044] hover:bg-[#f5efe8]"
              aria-label="Tutup menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className={`${CLAY_SOFT} mt-4 px-3.5 py-2.5`}>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#d97706]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.55px] text-[#1f1912]">
                {isOwner ? 'OWNER / PIMPINAN' : 'DISPATCHER / OPERASIONAL'}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#5c5044]">
              Semarang Barat • Jawa Tengah
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5">
          {navItems
            .filter((item) => !item.hidden)
            .map((item) => {
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.key);
                    setMobileOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-[13px] transition ${
                    isActive
                      ? `${CLAY_PILL_AMBER} font-semibold text-[#0f172a]`
                      : 'rounded-full text-[#5c5044] hover:bg-[#f5efe8] hover:text-[#1f1912] font-medium'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && item.badge !== null && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        isActive
                          ? 'bg-[#1f1912]/15 text-[#1f1912]'
                          : 'bg-[#f5efe8] text-[#855300]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
        </nav>
      </div>

      {/* User Profile Footer */}
      <div className="px-1 pt-4">
        <div className={`${CLAY_CARD} p-3.5 flex items-center justify-between gap-2`}>
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={isOwner ? '/images/avatar-admin.jpg' : '/images/avatar-owner.jpg'}
              alt={authUser.nama}
              className="h-9 w-9 rounded-full object-cover shrink-0 shadow-[0px_6px_14px_-3px_rgba(133,83,0,0.3)]"
            />
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-[#1f1912]">
                {authUser.nama}
              </p>
              <p className="truncate text-[11px] text-[#5c5044]">
                {isOwner ? 'Owner GNP' : 'Staff Operasional'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            title="Keluar"
            className="rounded-full p-2 text-[#5c5044] hover:bg-[#f5efe8] hover:text-red-600 transition shrink-0"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-30 w-72">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#1f1912]/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-72">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
}
