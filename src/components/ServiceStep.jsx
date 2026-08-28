import React from 'react';
import { Scissors, Sparkles, Flame, Crown, Smile, ShieldCheck, Check, Clock, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/barberData';

// Map icon strings to Lucide components
const iconMap = {
  Scissors,
  Sparkles,
  Flame,
  Crown,
  Smile,
  ShieldCheck
};

export default function ServiceStep({ selectedService, onSelectService, onNext }) {
  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-400 bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/20">
          Paso 1 de 4
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 font-heading">
          Selecciona tu <span className="text-gold-gradient">Servicio</span>
        </h2>
        <p className="text-zinc-400 text-sm mt-1 max-w-md mx-auto">
          Elige el corte o tratamiento que deseas para tu experiencia Altagama.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SERVICES.map((service) => {
          const Icon = iconMap[service.icon] || Scissors;
          const isSelected = selectedService?.id === service.id;

          return (
            <div
              key={service.id}
              onClick={() => onSelectService(service)}
              className={`relative rounded-2xl p-5 cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                isSelected
                  ? 'bg-gradient-to-b from-[#201d14] to-[#161618] border-2 border-gold-500 shadow-gold-glow translate-y-[-2px]'
                  : 'bg-[#151518]/90 border border-zinc-800/80 hover:border-gold-500/40 hover:bg-[#1a1a1e]'
              }`}
            >
              {/* Popular badge */}
              {service.popular && (
                <div className="absolute -top-3 right-4 bg-gradient-to-r from-gold-500 to-amber-600 text-black text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1">
                  <Crown className="w-3 h-3 fill-black" />
                  Más Pedido
                </div>
              )}

              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-gold-500 text-black shadow-md'
                          : 'bg-zinc-800/80 text-gold-400 border border-zinc-700/60'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                        {service.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                          <Clock className="w-3 h-3 text-zinc-500" />
                          {service.duration}
                        </span>
                        {service.badge && !service.popular && (
                          <span className="text-[10px] font-semibold text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded-md border border-zinc-700/50">
                            {service.badge}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Price Tag */}
                  <div className="text-right shrink-0">
                    <div className="text-xl sm:text-2xl font-black text-gold-400 font-heading">
                      S/. {service.price}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed pl-1">
                  {service.description}
                </p>
              </div>

              {/* Selection Radio / Check indicator */}
              <div className="mt-4 pt-3 border-t border-zinc-800/60 flex items-center justify-between text-xs">
                <span className={isSelected ? 'text-gold-300 font-semibold' : 'text-zinc-500'}>
                  {isSelected ? '✓ Servicio seleccionado' : 'Toca para seleccionar'}
                </span>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-gold-500 text-black ring-4 ring-gold-500/20'
                      : 'border border-zinc-700 bg-zinc-900'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Next Step Button */}
      <div className="mt-8 flex justify-end">
        <button
          onClick={onNext}
          disabled={!selectedService}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 ${
            selectedService
              ? 'btn-gold shadow-gold-glow cursor-pointer'
              : 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700/50'
          }`}
        >
          <span>Siguiente: Elegir Barbero</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
