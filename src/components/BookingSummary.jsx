import React from 'react';
import { Scissors, UserCheck, Calendar, Clock, Sparkles, Send, Check } from 'lucide-react';
import { BUSINESS_INFO } from '../data/barberData';

export default function BookingSummary({
  selectedService,
  selectedBarber,
  selectedDate,
  selectedTime,
  clientData,
  currentStep,
  setStep,
  onSubmitBooking
}) {
  const isReadyToBook =
    selectedService &&
    selectedBarber &&
    selectedDate &&
    selectedTime &&
    clientData.name.trim().length >= 3 &&
    clientData.phone.trim().length >= 8;

  return (
    <aside className="w-full bg-gradient-to-b from-[#19191d] to-[#121214] rounded-3xl p-6 border border-zinc-800/90 shadow-2xl relative overflow-hidden">
      {/* Decorative luxury gradient background accent */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gold-500/20 border border-gold-500/30 flex items-center justify-center text-gold-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <h3 className="text-base font-bold text-white font-heading">
            Resumen de tu Cita
          </h3>
        </div>
        <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest bg-zinc-900 px-2.5 py-1 rounded-full border border-zinc-800">
          En Vivo
        </span>
      </div>

      {/* Summary Items List */}
      <div className="py-4 space-y-3.5 text-sm">
        {/* Service Item */}
        <div className="flex items-start justify-between gap-3 group">
          <div className="flex items-start gap-2.5">
            <Scissors className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" />
            <div>
              <span className="text-xs text-zinc-400 block">Servicio</span>
              <span className="font-semibold text-white text-sm">
                {selectedService ? selectedService.name : 'No seleccionado'}
              </span>
              {selectedService && (
                <span className="text-[11px] text-zinc-400 block">
                  Duración: ~{selectedService.duration}
                </span>
              )}
            </div>
          </div>
          {selectedService ? (
            <button
              onClick={() => setStep(1)}
              className="text-xs font-bold text-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
            >
              Cambiar
            </button>
          ) : (
            <button
              onClick={() => setStep(1)}
              className="text-xs font-medium text-zinc-400 hover:text-white"
            >
              Elegir
            </button>
          )}
        </div>

        {/* Barber Item */}
        <div className="flex items-start justify-between gap-3 group">
          <div className="flex items-start gap-2.5">
            <UserCheck className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" />
            <div>
              <span className="text-xs text-zinc-400 block">Barbero</span>
              <span className="font-semibold text-white text-sm">
                {selectedBarber ? selectedBarber.name : 'No seleccionado'}
              </span>
            </div>
          </div>
          {selectedBarber ? (
            <button
              onClick={() => setStep(2)}
              className="text-xs font-bold text-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
            >
              Cambiar
            </button>
          ) : (
            <button
              onClick={() => setStep(2)}
              className="text-xs font-medium text-zinc-400 hover:text-white"
            >
              Elegir
            </button>
          )}
        </div>

        {/* Date & Time Item */}
        <div className="flex items-start justify-between gap-3 group">
          <div className="flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" />
            <div>
              <span className="text-xs text-zinc-400 block">Fecha y Hora</span>
              <span className="font-semibold text-white text-sm">
                {selectedDate && selectedTime
                  ? `${selectedDate.formattedFull} - ${selectedTime}`
                  : selectedDate
                  ? `${selectedDate.formattedFull} (Hora pendiente)`
                  : 'Pendiente'}
              </span>
            </div>
          </div>
          {selectedDate && selectedTime ? (
            <button
              onClick={() => setStep(3)}
              className="text-xs font-bold text-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
            >
              Cambiar
            </button>
          ) : (
            <button
              onClick={() => setStep(3)}
              className="text-xs font-medium text-zinc-400 hover:text-white"
            >
              Elegir
            </button>
          )}
        </div>

        {/* Client details info if filled */}
        {clientData.name && (
          <div className="pt-2 border-t border-zinc-800/60 flex items-start gap-2.5 text-xs text-zinc-300">
            <span className="text-gold-400 font-bold">👤 Cliente:</span>
            <span>{clientData.name} ({clientData.phone || 'Sin teléfono'})</span>
          </div>
        )}
      </div>

      {/* Pricing and Total section */}
      <div className="pt-4 border-t border-zinc-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xs font-medium text-zinc-400 block uppercase tracking-wider">
              Total a Pagar
            </span>
            <span className="text-[11px] text-zinc-400">
              Pago presencial en el local
            </span>
          </div>
          <div className="text-right">
            <span className="text-2xl sm:text-3xl font-black text-gold-400 font-heading">
              S/. {selectedService ? selectedService.price : '0'}
            </span>
          </div>
        </div>

        {/* Action Button */}
        {currentStep === 4 ? (
          <button
            onClick={onSubmitBooking}
            disabled={!isReadyToBook}
            className={`w-full py-3.5 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all ${
              isReadyToBook
                ? 'btn-gold shadow-gold-glow cursor-pointer'
                : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>Enviar a WhatsApp</span>
          </button>
        ) : (
          <button
            onClick={() => {
              if (!selectedService) setStep(1);
              else if (!selectedBarber) setStep(2);
              else if (!selectedDate || !selectedTime) setStep(3);
              else setStep(4);
            }}
            className="w-full py-3 px-4 rounded-xl font-bold text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition-colors flex items-center justify-center gap-2 border border-zinc-700 cursor-pointer"
          >
            <span>Continuar Reserva</span>
            <span>→</span>
          </button>
        )}

        {/* WhatsApp destination helper */}
        <div className="mt-3 text-center">
          <p className="text-[11px] text-zinc-400">
            Reserva directa a: <strong className="text-gold-300 font-semibold">{BUSINESS_INFO.displayPhone}</strong>
          </p>
        </div>
      </div>
    </aside>
  );
}
