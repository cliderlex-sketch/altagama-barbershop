import React from 'react';
import { MapPin, Clock, CreditCard, Phone, MessageSquare, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/barberData';

export default function LocationHours() {
  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 border-t border-zinc-800/80 bg-[#0d0d0f]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400 bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/20">
            Ubicación & Atención
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 font-heading">
            Visítanos en <span className="text-gold-gradient">Altagama</span>
          </h2>
          <p className="text-zinc-400 text-sm mt-1 max-w-md mx-auto">
            Disfruta de una experiencia exclusiva con bebidas de cortesía y atención VIP.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Horarios */}
          <div className="bg-[#151518] rounded-2xl p-6 border border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-heading">
                Horarios de Atención
              </h3>
              <ul className="space-y-2 text-xs text-zinc-300">
                <li className="flex justify-between pb-1.5 border-b border-zinc-800">
                  <span className="font-semibold text-zinc-400">Lunes a Sábado:</span>
                  <span className="text-gold-300 font-bold">9:30 AM - 9:00 PM</span>
                </li>
                <li className="flex justify-between pb-1.5 border-b border-zinc-800">
                  <span className="font-semibold text-zinc-400">Domingos:</span>
                  <span className="text-gold-300 font-bold">10:00 AM - 6:00 PM</span>
                </li>
                <li className="text-[11px] text-emerald-400 pt-1 flex items-center gap-1.5 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  Atención continua sin interrupción de almuerzo
                </li>
              </ul>
            </div>
          </div>

          {/* Card 2: Ubicación & Contacto */}
          <div className="bg-[#151518] rounded-2xl p-6 border border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-heading">
                Ubicación & Contacto
              </h3>
              <p className="text-xs text-zinc-300 mb-3 leading-relaxed">
                {BUSINESS_INFO.address}
              </p>
              <div className="space-y-1.5 text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-gold-400" />
                  <span>{BUSINESS_INFO.displayPhone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp 24/7 activo</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-800">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent('Hola Altagama Barbershop, deseo consultar la ubicación exacta.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-bold text-gold-300 flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Pedir Ubicación GPS</span>
                <span>📍</span>
              </a>
            </div>
          </div>

          {/* Card 3: Métodos de Pago */}
          <div className="bg-[#151518] rounded-2xl p-6 border border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 mb-4">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-heading">
                Medios de Pago
              </h3>
              <p className="text-xs text-zinc-400 mb-3">
                Comodidad y seguridad para pagar al finalizar tu servicio:
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-center font-bold text-purple-300">
                  📱 Yape
                </div>
                <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-center font-bold text-sky-300">
                  ⚡ Plin
                </div>
                <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-center font-bold text-zinc-200">
                  💳 Tarjetas Visa/MC
                </div>
                <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-center font-bold text-amber-300">
                  💵 Efectivo
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center gap-1 text-[11px] text-zinc-400">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Emitimos boleta y factura electrónica</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
