import React, { useState } from 'react';
import { CheckCircle, MessageSquare, Copy, ExternalLink, X, Calendar, Clock, Scissors, User } from 'lucide-react';
import { BUSINESS_INFO } from '../data/barberData';

export default function SuccessModal({ isOpen, onClose, bookingDetails, waLink, rawMessage }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#151518] rounded-3xl border border-gold-500/40 p-6 sm:p-8 shadow-2xl overflow-hidden">
        {/* Decorative gold glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-gold-500/20 rounded-full blur-3xl" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon Badge */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <CheckCircle className="w-8 h-8" />
          </div>
        </div>

        {/* Modal Title */}
        <div className="text-center mb-6">
          <h3 className="text-2xl font-extrabold text-white font-heading">
            ¡Reserva Lista para Enviar!
          </h3>
          <p className="text-sm text-zinc-300 mt-1">
            Se ha generado el mensaje oficial de tu cita para WhatsApp.
          </p>
        </div>

        {/* Booking Card Details */}
        <div className="bg-zinc-900/90 rounded-2xl p-4 border border-zinc-800 space-y-2.5 text-xs text-zinc-300 mb-6">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-800 font-bold text-white text-sm">
            <span>💈 Altagama Barbershop</span>
            <span className="text-gold-400 font-extrabold">S/. {bookingDetails.service?.price}</span>
          </div>
          <div className="flex items-center gap-2">
            <Scissors className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span><strong>Servicio:</strong> {bookingDetails.service?.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <User className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span><strong>Barbero:</strong> {bookingDetails.barber?.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span><strong>Fecha:</strong> {bookingDetails.date?.formattedFull}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span><strong>Hora:</strong> {bookingDetails.time}</span>
          </div>
        </div>

        {/* Direct Action Buttons */}
        <div className="space-y-3">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 rounded-xl btn-gold text-sm font-extrabold flex items-center justify-center gap-2 shadow-gold-glow"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Abrir WhatsApp Ahora</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <button
            onClick={handleCopy}
            className="w-full py-3 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copied ? '✓ ¡Mensaje Copiado al Portapapeles!' : 'Copiar Texto del Mensaje'}</span>
          </button>
        </div>

        {/* Footer Note */}
        <div className="mt-5 text-center">
          <p className="text-[11px] text-zinc-500">
            ¿Deseas hacer otra reserva o cambiar algún detalle?{' '}
            <button
              onClick={onClose}
              className="text-gold-400 hover:underline font-semibold"
            >
              Volver al inicio
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
