import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { REVIEWS } from '../data/barberData';

export default function Reviews() {
  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a] border-t border-zinc-800/60">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400 bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/20">
            Opiniones Reales
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 font-heading">
            Lo que dicen nuestros <span className="text-gold-gradient">Clientes</span>
          </h2>
          <p className="text-zinc-400 text-sm mt-1 max-w-md mx-auto">
            Más de 500 caballeros satisfechos confían en nuestro estilo y profesionalismo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-[#141417] rounded-2xl p-6 border border-zinc-800/80 flex flex-col justify-between relative group hover:border-gold-500/30 transition-all"
            >
              <Quote className="w-8 h-8 text-gold-500/15 absolute top-4 right-4 group-hover:text-gold-500/30 transition-colors" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-zinc-300 italic leading-relaxed mb-4">
                  "{review.comment}"
                </p>
              </div>

              {/* Author */}
              <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white flex items-center gap-1">
                    <span>{review.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  </h4>
                  <span className="text-[10px] text-zinc-400">{review.date}</span>
                </div>
                <span className="text-[10px] text-gold-400/90 font-semibold bg-gold-500/10 px-2 py-0.5 rounded">
                  Cliente Verificado
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
