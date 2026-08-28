import React from 'react';
import { Scissors, UserCheck, Calendar, User } from 'lucide-react';

export default function StepIndicator({ currentStep, setStep, completedSteps }) {
  const steps = [
    { number: 1, label: 'Servicio', icon: Scissors, shortLabel: '1. Servicio' },
    { number: 2, label: 'Barbero', icon: UserCheck, shortLabel: '2. Barbero' },
    { number: 3, label: 'Fecha & Hora', icon: Calendar, shortLabel: '3. Horario' },
    { number: 4, label: 'Tus Datos', icon: User, shortLabel: '4. Datos' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 my-8">
      {/* Desktop & Tablet Stepper */}
      <div className="hidden sm:flex items-center justify-between relative">
        <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-0.5 bg-zinc-800 -z-0">
          <div
            className="h-full bg-gradient-to-r from-gold-600 via-gold-400 to-amber-500 transition-all duration-500 ease-out"
            style={{
              width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
            }}
          />
        </div>

        {steps.map((step) => {
          const Icon = step.icon;
          const isActive = currentStep === step.number;
          const isDone = currentStep > step.number || completedSteps.includes(step.number);

          return (
            <button
              key={step.number}
              onClick={() => setStep(step.number)}
              className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-none"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 font-bold ${
                  isActive
                    ? 'bg-gradient-to-br from-gold-400 to-gold-600 text-black shadow-gold-glow scale-110 ring-4 ring-gold-500/20'
                    : isDone
                    ? 'bg-zinc-900 border-2 border-gold-500/80 text-gold-400'
                    : 'bg-zinc-900 border border-zinc-700 text-zinc-500 hover:border-zinc-500'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span
                className={`mt-2 text-xs font-semibold tracking-wide transition-colors ${
                  isActive
                    ? 'text-gold-300'
                    : isDone
                    ? 'text-zinc-200'
                    : 'text-zinc-500'
                }`}
              >
                {step.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile Stepper */}
      <div className="sm:hidden flex items-center justify-between bg-zinc-900/90 border border-zinc-800 rounded-2xl p-2 px-3 shadow-lg">
        {steps.map((step) => {
          const Icon = step.icon;
          const isActive = currentStep === step.number;
          const isDone = currentStep > step.number || completedSteps.includes(step.number);

          return (
            <button
              key={step.number}
              onClick={() => setStep(step.number)}
              className={`flex-1 flex flex-col items-center py-1.5 px-1 rounded-xl transition-all ${
                isActive
                  ? 'bg-gold-500/10 text-gold-400 font-bold border border-gold-500/30'
                  : isDone
                  ? 'text-zinc-300'
                  : 'text-zinc-600'
              }`}
            >
              <div className="flex items-center gap-1">
                <Icon className="w-4 h-4" />
                <span className="text-xs">{step.number}</span>
              </div>
              <span className="text-[10px] mt-0.5 font-medium truncate max-w-[65px]">
                {step.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
