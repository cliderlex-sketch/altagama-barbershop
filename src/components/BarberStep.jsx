import React from 'react';
import { Star, Check, ArrowRight, ArrowLeft, UserCheck, Award } from 'lucide-react';
import { BARBERS } from '../data/barberData';

export default function BarberStep({ selectedBarber, onSelectBarber, onNext, onPrev }) {
  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-400 bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/20">
          Paso 2 de 4
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 font-heading">
          Elige a tu <span className="text-gold-gradient">Especialista</span>
        </h2>
        <p className="text-zinc-400 text-sm mt-1 max-w-md mx-auto">
          Selecciona al barbero de tu preferencia o déjalo en manos de nuestro primer profesional disponible.
        </p>
      </div>

      {/* Barbers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {BARBERS.map((barber) => {
          const isSelected = selectedBarber?.id === barber.id;

          return (
            <div
              key={barber.id}
              onClick={() => onSelectBarber(barber)}
              className={`relative rounded-2xl p-5 cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                isSelected
                  ? 'bg-gradient-to-b from-[#201d14] to-[#161618] border-2 border-gold-500 shadow-gold-glow translate-y-[-2px]'
                  : 'bg-[#151518]/90 border border-zinc-800/80 hover:border-gold-500/40 hover:bg-[#1a1a1e]'
              }`}
            >
              {/* Top Badge */}
              <div className="flex justify-between items-center mb-4">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gold-300 bg-gold-500/15 border border-gold-500/30 px-2.5 py-0.5 rounded-full">
                  {barber.badge}
                </span>
                
                <div className="flex items-center gap-1 text-xs text-amber-400 font-semibold bg-zinc-900 px-2 py-0.5 rounded-md border border-zinc-800">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{barber.rating}</span>
                </div>
              </div>

              {/* Barber Details */}
              <div className="text-center mb-4">
                <div className="relative inline-block mx-auto mb-3">
                  <img
                    src={barber.avatar}
                    alt={barber.name}
                    className={`w-20 h-20 rounded-2xl object-cover object-center border-2 transition-all ${
                      isSelected ? 'border-gold-400 shadow-gold-glow scale-105' : 'border-zinc-700'
                    }`}
                  />
                  {isSelected && (
                    <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-gold-500 text-black rounded-full flex items-center justify-center shadow-md ring-2 ring-zinc-900">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white font-heading">
                  {barber.name}
                </h3>
                <p className="text-xs font-semibold text-gold-400/90 mt-0.5">
                  {barber.role}
                </p>
                <p className="text-[11px] text-zinc-400 mt-1">
                  {barber.experience}
                </p>

                <div className="mt-3 p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 text-left">
                  <div className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">
                    Especialidad:
                  </div>
                  <div className="text-xs text-zinc-300 font-medium mt-0.5 leading-snug">
                    {barber.specialty}
                  </div>
                </div>
              </div>

              {/* Action Button state */}
              <div className="pt-2">
                <button
                  type="button"
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    isSelected
                      ? 'bg-gold-500 text-black shadow-sm'
                      : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                  }`}
                >
                  {isSelected ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      <span>Seleccionado</span>
                    </>
                  ) : (
                    <span>Elegir este barbero</span>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="mt-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
        <button
          onClick={onPrev}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-zinc-900 text-zinc-300 hover:bg-zinc-800 border border-zinc-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Servicios</span>
        </button>

        <button
          onClick={onNext}
          disabled={!selectedBarber}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 ${
            selectedBarber
              ? 'btn-gold shadow-gold-glow cursor-pointer'
              : 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700/50'
          }`}
        >
          <span>Siguiente: Fecha & Hora</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
