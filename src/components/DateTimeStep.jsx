import React, { useMemo } from 'react';
import { Calendar as CalendarIcon, Clock, Sun, Sunset, Moon, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { TIME_SLOTS } from '../data/barberData';

// Helper to generate the upcoming 10 days
function generateDates() {
  const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const fullDaysOfWeek = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Set', 'Oct', 'Nov', 'Dic'];
  const fullMonths = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  const dates = [];
  const today = new Date();

  for (let i = 0; i < 10; i++) {
    const d = new Date();
    d.setDate(today.getDate() + i);

    const isToday = i === 0;
    const isTomorrow = i === 1;

    let relativeLabel = '';
    if (isToday) relativeLabel = 'Hoy';
    else if (isTomorrow) relativeLabel = 'Mañana';

    const dayName = daysOfWeek[d.getDay()];
    const fullDayName = fullDaysOfWeek[d.getDay()];
    const dayNumber = d.getDate();
    const monthName = months[d.getMonth()];
    const fullMonthName = fullMonths[d.getMonth()];
    const year = d.getFullYear();

    // Standard formatted string: "Viernes, 28 de Agosto"
    const formattedFull = `${fullDayName}, ${dayNumber} de ${fullMonthName}`;
    const isoKey = `${year}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(dayNumber).padStart(2, '0')}`;

    dates.push({
      isoKey,
      dayName,
      dayNumber,
      monthName,
      formattedFull,
      relativeLabel,
      isSunday: d.getDay() === 0
    });
  }

  return dates;
}

export default function DateTimeStep({
  selectedDate,
  onSelectDate,
  selectedTime,
  onSelectTime,
  onNext,
  onPrev
}) {
  const availableDates = useMemo(() => generateDates(), []);

  // Group time slots by period
  const morningSlots = TIME_SLOTS.filter(s => s.period === 'mañana');
  const afternoonSlots = TIME_SLOTS.filter(s => s.period === 'tarde');
  const nightSlots = TIME_SLOTS.filter(s => s.period === 'noche');

  const isValid = selectedDate && selectedTime;

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-400 bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/20">
          Paso 3 de 4
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 font-heading">
          Elige <span className="text-gold-gradient">Fecha & Hora</span>
        </h2>
        <p className="text-zinc-400 text-sm mt-1 max-w-md mx-auto">
          Selecciona el día y el horario que mejor se adapte a tu agenda.
        </p>
      </div>

      {/* Date Picker Horizontal Carousel */}
      <div className="mb-8">
        <label className="flex items-center gap-2 text-sm font-bold text-zinc-200 mb-3">
          <CalendarIcon className="w-4 h-4 text-gold-400" />
          <span>1. Selecciona el Día:</span>
          {selectedDate && (
            <span className="text-xs font-normal text-gold-400 ml-auto">
              {selectedDate.formattedFull}
            </span>
          )}
        </label>

        <div className="flex gap-2.5 overflow-x-auto pb-3 pt-1 scrollbar-thin no-scrollbar">
          {availableDates.map((item) => {
            const isSelected = selectedDate?.isoKey === item.isoKey;

            return (
              <button
                key={item.isoKey}
                onClick={() => onSelectDate(item)}
                className={`flex-shrink-0 w-20 sm:w-24 py-3 px-2 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#252013] to-[#17171a] border-2 border-gold-500 shadow-gold-glow scale-105'
                    : 'bg-[#161619] border border-zinc-800 hover:border-zinc-700 hover:bg-[#1c1c20]'
                }`}
              >
                {item.relativeLabel ? (
                  <span className={`text-[10px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-full mb-1 ${
                    isSelected ? 'bg-gold-500 text-black' : 'bg-zinc-800 text-gold-400'
                  }`}>
                    {item.relativeLabel}
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-zinc-400 mb-1">
                    {item.dayName}
                  </span>
                )}

                <span className={`text-xl sm:text-2xl font-black font-heading ${
                  isSelected ? 'text-gold-300' : 'text-white'
                }`}>
                  {item.dayNumber}
                </span>

                <span className="text-[11px] text-zinc-500 uppercase font-medium">
                  {item.monthName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time Slots Selection */}
      <div className="bg-[#141417]/80 rounded-2xl p-5 border border-zinc-800/80 mb-8">
        <label className="flex items-center gap-2 text-sm font-bold text-zinc-200 mb-4">
          <Clock className="w-4 h-4 text-gold-400" />
          <span>2. Selecciona la Hora:</span>
          {selectedTime && (
            <span className="text-xs font-semibold text-emerald-400 ml-auto flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {selectedTime}
            </span>
          )}
        </label>

        {/* Morning Section */}
        <div className="mb-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 mb-2.5">
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span>Turno Mañana (09:30 AM - 12:30 PM)</span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {morningSlots.map((slot) => {
              const isSelected = selectedTime === slot.time;
              return (
                <button
                  key={slot.time}
                  onClick={() => onSelectTime(slot.time)}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gold-500 text-black font-bold shadow-gold-glow scale-105'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-gold-500/40 hover:bg-zinc-800'
                  }`}
                >
                  {slot.time}
                </button>
              );
            })}
          </div>
        </div>

        {/* Afternoon Section */}
        <div className="mb-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 mb-2.5">
            <Sunset className="w-3.5 h-3.5 text-orange-400" />
            <span>Turno Tarde (02:00 PM - 06:30 PM)</span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {afternoonSlots.map((slot) => {
              const isSelected = selectedTime === slot.time;
              return (
                <button
                  key={slot.time}
                  onClick={() => onSelectTime(slot.time)}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gold-500 text-black font-bold shadow-gold-glow scale-105'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-gold-500/40 hover:bg-zinc-800'
                  }`}
                >
                  {slot.time}
                </button>
              );
            })}
          </div>
        </div>

        {/* Night Section */}
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 mb-2.5">
            <Moon className="w-3.5 h-3.5 text-indigo-400" />
            <span>Turno Noche (07:15 PM - 08:40 PM)</span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-3 gap-2">
            {nightSlots.map((slot) => {
              const isSelected = selectedTime === slot.time;
              return (
                <button
                  key={slot.time}
                  onClick={() => onSelectTime(slot.time)}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gold-500 text-black font-bold shadow-gold-glow scale-105'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-gold-500/40 hover:bg-zinc-800'
                  }`}
                >
                  {slot.time}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
        <button
          onClick={onPrev}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-zinc-900 text-zinc-300 hover:bg-zinc-800 border border-zinc-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Barbero</span>
        </button>

        <button
          onClick={onNext}
          disabled={!isValid}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 ${
            isValid
              ? 'btn-gold shadow-gold-glow cursor-pointer'
              : 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700/50'
          }`}
        >
          <span>Siguiente: Tus Datos</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
