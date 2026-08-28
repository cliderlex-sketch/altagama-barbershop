import React from 'react';
import { User, Phone, MessageSquare, ArrowLeft, Send, CheckCircle2, Shield } from 'lucide-react';

export default function ClientStep({
  clientData,
  onChangeClientData,
  onSubmitBooking,
  onPrev,
  selectedService,
  selectedBarber,
  selectedDate,
  selectedTime,
  error
}) {
  const isFormComplete =
    clientData.name.trim().length >= 3 &&
    clientData.phone.trim().length >= 8 &&
    selectedService &&
    selectedBarber &&
    selectedDate &&
    selectedTime;

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-400 bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/20">
          Paso 4 de 4
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 font-heading">
          Tus <span className="text-gold-gradient">Datos de Contacto</span>
        </h2>
        <p className="text-zinc-400 text-sm mt-1 max-w-md mx-auto">
          Ingresa tu nombre y teléfono para registrar tu turno y enviar tu reserva directa al WhatsApp de la barbería.
        </p>
      </div>

      <div className="max-w-xl mx-auto">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmitBooking();
          }}
          className="bg-[#151518]/90 rounded-2xl p-6 sm:p-8 border border-zinc-800 shadow-2xl space-y-5"
        >
          {/* Client Name Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
              Nombre Completo <span className="text-gold-400">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <User className="w-5 h-5 text-gold-500/70" />
              </div>
              <input
                type="text"
                required
                placeholder="Ej. Juan Pérez"
                value={clientData.name}
                onChange={(e) => onChangeClientData('name', e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-zinc-900/90 border border-zinc-700/80 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all text-sm font-medium"
              />
            </div>
            {clientData.name.trim().length > 0 && clientData.name.trim().length < 3 && (
              <p className="text-[11px] text-amber-400 mt-1.5">
                Por favor escribe tu nombre completo.
              </p>
            )}
          </div>

          {/* Client WhatsApp Phone Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
              Número de WhatsApp <span className="text-gold-400">*</span>
            </label>
            <div className="relative flex">
              {/* Country indicator */}
              <div className="inline-flex items-center gap-1.5 px-3 py-3 rounded-l-xl bg-zinc-800 border-y border-l border-zinc-700 text-zinc-300 text-xs font-semibold select-none">
                <span>🇵🇪</span>
                <span>+51</span>
              </div>
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                  <Phone className="w-4 h-4 text-gold-500/70" />
                </div>
                <input
                  type="tel"
                  required
                  placeholder="987 654 321"
                  value={clientData.phone}
                  onChange={(e) => onChangeClientData('phone', e.target.value.replace(/[^0-9\s-]/g, ''))}
                  className="w-full pl-9 pr-4 py-3 bg-zinc-900/90 border border-zinc-700/80 rounded-r-xl text-white placeholder-zinc-500 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all text-sm font-medium"
                />
              </div>
            </div>
            <p className="text-[11px] text-zinc-400 mt-1.5">
              Te enviaremos la confirmación y recordatorio a este número.
            </p>
          </div>

          {/* Optional Notes */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
              Notas Especiales <span className="text-zinc-500 font-normal lowercase">(opcional)</span>
            </label>
            <div className="relative">
              <div className="absolute top-3 left-3 text-zinc-500 pointer-events-none">
                <MessageSquare className="w-4 h-4 text-gold-500/70" />
              </div>
              <textarea
                rows={2}
                placeholder="Ej. Prefiero degradado con la 0.5, toalla caliente adicional, etc."
                value={clientData.notes}
                onChange={(e) => onChangeClientData('notes', e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-zinc-900/90 border border-zinc-700/80 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all text-sm resize-none"
              />
            </div>
          </div>

          {/* Error display if any */}
          {error && (
            <div className="p-3 bg-red-950/50 border border-red-500/40 rounded-xl text-red-300 text-xs font-medium flex items-center gap-2">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Guarantee / Privacy note */}
          <div className="pt-2 flex items-center gap-2 text-[11px] text-zinc-400">
            <Shield className="w-4 h-4 text-gold-400 shrink-0" />
            <span>Sin pagos por adelantado. Pagas directamente en la barbería tras tu servicio.</span>
          </div>

          {/* Submit Action Button */}
          <div className="pt-4 border-t border-zinc-800">
            <button
              type="submit"
              disabled={!isFormComplete}
              className={`w-full py-4 px-6 rounded-xl font-extrabold text-base flex items-center justify-center gap-3 transition-all duration-300 ${
                isFormComplete
                  ? 'btn-gold shadow-gold-glow-lg cursor-pointer transform hover:scale-[1.02]'
                  : 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700/50'
              }`}
            >
              <Send className="w-5 h-5" />
              <span>Confirmar y Enviar Reserva a WhatsApp</span>
            </button>
            <p className="text-center text-[11px] text-zinc-400 mt-2">
              Se abrirá WhatsApp con el mensaje estructurado para nuestro equipo (+51 913 258 486).
            </p>
          </div>
        </form>

        {/* Back button */}
        <div className="mt-4 flex justify-start">
          <button
            onClick={onPrev}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Modificar Fecha u Horario</span>
          </button>
        </div>
      </div>
    </div>
  );
}
