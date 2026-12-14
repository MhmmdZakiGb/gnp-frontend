'use client';

import React from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Lock, Shield, XCircle } from 'lucide-react';
import { CLAY_CARD, CLAY_INPUT, CLAY_PILL_AMBER, CLAY_SOFT } from './clay';

interface LoginScreenProps {
  loginRoleTab: 'admin' | 'owner';
  setLoginRoleTab: (role: 'admin' | 'owner') => void;
  loginEmail: string;
  setLoginEmail: (email: string) => void;
  loginPassword: string;
  setLoginPassword: (password: string) => void;
  showPassword: boolean;
  setShowPassword: React.Dispatch<React.SetStateAction<boolean>>;
  loginError: string;
  isLoggingIn: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export function LoginScreen({
  loginRoleTab,
  setLoginRoleTab,
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  showPassword,
  setShowPassword,
  loginError,
  isLoggingIn,
  onSubmit,
}: LoginScreenProps) {
  return (
    <div className="min-h-screen bg-[#f2ede7] flex items-center justify-center p-4 sm:p-6 text-[#1f1912]">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className={`${CLAY_CARD} p-4 inline-flex items-center justify-center`}>
            <img
              src="/images/logo-gnp.png"
              alt="CV Giri Nusa Persada"
              className="h-12 w-auto object-contain"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#855300] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-[0px_6px_14px_-3px_rgba(133,83,0,0.3)]">
              <Shield className="h-3.5 w-3.5" />
              Portal Operasional Internal
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#1f1912]">
              CV Giri Nusa Persada
            </h1>
            <p className="mt-1 text-sm text-[#5c5044]">
              Depo Kalibanteng • Manajemen Armada &amp; Approval Sewa
            </p>
          </div>
        </div>

        {/* Claymorphic Login Card */}
        <div className={`${CLAY_CARD} p-6 sm:p-8 space-y-6`}>
          {/* Role Switcher Pills */}
          <div className={`${CLAY_SOFT} p-1.5 grid grid-cols-2 gap-1.5`}>
            <button
              type="button"
              onClick={() => {
                setLoginRoleTab('admin');
                setLoginEmail('admin@gnp.co.id');
              }}
              className={`rounded-[12px] py-2.5 text-xs font-semibold transition ${
                loginRoleTab === 'admin'
                  ? 'bg-[#f59e0b] text-[#0f172a] shadow-[0px_6px_12px_-3px_rgba(133,83,0,0.25)]'
                  : 'text-[#5c5044] hover:text-[#1f1912]'
              }`}
            >
              Admin Operasional
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginRoleTab('owner');
                setLoginEmail('owner@gnp.co.id');
              }}
              className={`rounded-[12px] py-2.5 text-xs font-semibold transition ${
                loginRoleTab === 'owner'
                  ? 'bg-[#f59e0b] text-[#0f172a] shadow-[0px_6px_12px_-3px_rgba(133,83,0,0.25)]'
                  : 'text-[#5c5044] hover:text-[#1f1912]'
              }`}
            >
              Owner / Pimpinan
            </button>
          </div>

          {loginError && (
            <div className="flex items-start gap-2.5 rounded-[16px] border border-red-200 bg-red-50/90 p-3.5 text-xs text-red-700 font-medium">
              <XCircle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#1f1912] mb-1.5">
                Email Operasional <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@gnp.co.id"
                className={CLAY_INPUT}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1f1912] mb-1.5">
                Kata Sandi <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className={`${CLAY_INPUT} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5c5044] hover:text-[#1f1912]"
                  aria-label="Toggle password"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className={`w-full ${CLAY_PILL_AMBER} py-3.5 text-sm font-bold transition hover:brightness-105 disabled:opacity-60`}
            >
              {isLoggingIn ? 'Memverifikasi Kredensial...' : 'Masuk Portal Operasional GNP'}
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e5d9cb] pt-4 text-[11px] text-[#5c5044]">
            <span className="flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-[#855300]" />
              Terhubung ke Laravel Sanctum
            </span>
            <Link href="/" className="font-semibold text-[#855300] hover:underline">
              &larr; Kembali ke Website Publik
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
