import React from 'react';
import { Star, ShieldCheck, Clock, MapPin, Sparkles, Scissors } from 'lucide-react';
import { BUSINESS_INFO } from '../data/barberData';

export default function Header({ onStartBooking }) {
  return (
    <header className="relative overflow-hidden pt-6 pb-12 px-4 sm:px-6 lg:px-8 border-b border-zinc-800/80 bg-gradient-to-b from-[#141417] via-[#0d0d0f] to-[#0a0a0a]">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-80 bg-gradient-to-b from-amber-500/10 via-amber-600/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute -top-24 right-1/4 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Top announcement badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-gold-500/30 text-xs font-medium text-gold-300 mb-6 shadow-inner backdrop-blur-md">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Atención Hoy: Citas Disponibles</span>
          <span className="text-zinc-600">•</span>
          <span className="text-zinc-400">Lima, Perú</span>
        </div>

        {/* Brand Embossed Logo Badge */}
        <div className="flex justify-center mb-5">
          <div className="relative group">
            {/* Outer golden glow */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-gold-600 via-amber-300 to-gold-600 opacity-40 blur-md group-hover:opacity-75 transition duration-500"></div>
            
            {/* Logo container with metallic bevel */}
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-b from-[#222226] via-[#141416] to-[#09090a] p-[2px] shadow-2xl border border-gold-500/40 flex items-center justify-center">
              <div className="w-full h-full rounded-[14px] bg-[#111113] flex flex-col items-center justify-center p-2 relative overflow-hidden">
                {/* Diagonal shine line */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none"></div>
                
                {/* Crown / Star icon */}
                <div className="flex items-center gap-1 text-gold-400 mb-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
                </div>

                {/* Monogram AG */}
                <div className="font-brand font-black text-3xl sm:text-4xl tracking-tighter text-gold-gradient drop-shadow-[0_2px_10px_rgba(212,175,55,0.4)]">
                  AG
                </div>
                
                <div className="text-[8px] uppercase tracking-[0.25em] font-semibold text-zinc-400 mt-0.5">
                  ALTAGAMA
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white uppercase font-heading">
          <span className="text-gold-gradient drop-shadow-sm">Altagama</span>{' '}
          <span className="text-white">Barbershop</span>
        </h1>

        {/* Slogan */}
        <p className="mt-3 text-base sm:text-xl text-zinc-300 max-w-2xl mx-auto font-normal leading-relaxed">
          {BUSINESS_INFO.slogan}
        </p>

        {/* Feature Badges */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-zinc-300">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900/80 border border-zinc-800">
            <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
            <span className="font-semibold text-white">{BUSINESS_INFO.rating}</span>
            <span className="text-zinc-400">({BUSINESS_INFO.reviewsCount} reseñas)</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900/80 border border-zinc-800">
            <Scissors className="w-4 h-4 text-gold-400" />
            <span>Barberos Certificados</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900/80 border border-zinc-800">
            <Clock className="w-4 h-4 text-gold-400" />
            <span>Confirmación Inmediata</span>
          </div>
        </div>

        {/* Quick action button */}
        <div className="mt-8">
          <button
            onClick={onStartBooking}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl btn-gold text-sm sm:text-base font-bold shadow-gold-glow cursor-pointer transition-all transform hover:scale-105 active:scale-95"
          >
            <span>Reservar Mi Cita Ahora</span>
            <span className="text-lg">✂️</span>
          </button>
        </div>
      </div>
    </header>
  );
}
