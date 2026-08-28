import React from 'react';
import { Scissors, MessageSquare, Instagram, Phone, MapPin, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../data/barberData';

export default function Footer() {
  return (
    <footer className="bg-[#070708] border-t border-zinc-800/90 text-zinc-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-zinc-800/80 text-center md:text-left">
          {/* Brand Info */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 font-brand font-black text-lg">
              AG
            </div>
            <div>
              <h4 className="text-base font-extrabold text-white uppercase tracking-wider font-heading">
                {BUSINESS_INFO.name}
              </h4>
              <p className="text-xs text-zinc-400">
                {BUSINESS_INFO.slogan}
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-xs font-semibold text-emerald-400 border border-zinc-800 flex items-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp: {BUSINESS_INFO.displayPhone}</span>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400 text-center">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. Todos los derechos reservados.</p>
          <p className="flex items-center justify-center gap-1 text-zinc-400">
            Diseñado con <span className="text-gold-400">★</span> Estilo Premium & Dark Mode
          </p>
        </div>
      </div>
    </footer>
  );
}
