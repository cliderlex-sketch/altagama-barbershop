import React, { useState, useRef } from 'react';
import Header from './components/Header';
import StepIndicator from './components/StepIndicator';
import ServiceStep from './components/ServiceStep';
import BarberStep from './components/BarberStep';
import DateTimeStep from './components/DateTimeStep';
import ClientStep from './components/ClientStep';
import BookingSummary from './components/BookingSummary';
import SuccessModal from './components/SuccessModal';
import LocationHours from './components/LocationHours';
import Reviews from './components/Reviews';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import { BUSINESS_INFO, SERVICES, BARBERS } from './data/barberData';

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState(SERVICES[0]); // Default to popular or first
  const [selectedBarber, setSelectedBarber] = useState(BARBERS[0]); // Default to first available
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [clientData, setClientData] = useState({
    name: '',
    phone: '',
    notes: ''
  });
  const [errorMessage, setErrorMessage] = useState('');
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [generatedWaLink, setGeneratedWaLink] = useState('');
  const [rawMessageText, setRawMessageText] = useState('');

  const bookingSectionRef = useRef(null);

  // Scroll smoothly to the booking section
  const handleScrollToBooking = () => {
    bookingSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Change client data field
  const handleClientDataChange = (field, value) => {
    setClientData(prev => ({ ...prev, [field]: value }));
    if (errorMessage) setErrorMessage('');
  };

  // Calculate completed steps
  const completedSteps = [];
  if (selectedService) completedSteps.push(1);
  if (selectedBarber) completedSteps.push(2);
  if (selectedDate && selectedTime) completedSteps.push(3);
  if (clientData.name.trim().length >= 3 && clientData.phone.trim().length >= 8) completedSteps.push(4);

  // Generate WhatsApp message and trigger redirect
  const handleBookingSubmit = () => {
    // 1. Validation
    if (!selectedService) {
      setErrorMessage('Por favor selecciona un servicio en el Paso 1.');
      setCurrentStep(1);
      return;
    }
    if (!selectedBarber) {
      setErrorMessage('Por favor selecciona un barbero en el Paso 2.');
      setCurrentStep(2);
      return;
    }
    if (!selectedDate || !selectedTime) {
      setErrorMessage('Por favor selecciona la fecha y la hora en el Paso 3.');
      setCurrentStep(3);
      return;
    }
    if (!clientData.name.trim() || clientData.name.trim().length < 3) {
      setErrorMessage('Por favor ingresa tu nombre completo.');
      setCurrentStep(4);
      return;
    }
    if (!clientData.phone.trim() || clientData.phone.trim().length < 8) {
      setErrorMessage('Por favor ingresa un número de teléfono / WhatsApp válido.');
      setCurrentStep(4);
      return;
    }

    setErrorMessage('');

    // 2. Structured WhatsApp message
    const formattedNotes = clientData.notes.trim() ? clientData.notes.trim() : 'Ninguna';
    const message = 
`💈 *NUEVA RESERVA - ALTAGAMA BARBERSHOP* 💈
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 *Cliente:* ${clientData.name.trim()}
📱 *WhatsApp:* +51 ${clientData.phone.trim()}
✂️ *Servicio:* ${selectedService.name} (S/. ${selectedService.price})
⏳ *Duración aprox.:* ${selectedService.duration}
💈 *Especialista:* ${selectedBarber.name}
📅 *Fecha:* ${selectedDate.formattedFull}
⏰ *Hora:* ${selectedTime}
💬 *Notas:* ${formattedNotes}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💰 *Total a Pagar:* S/. ${selectedService.price} (en el local)

¡Hola Altagama Barbershop! Deseo confirmar la reserva de mi turno realizada desde la web oficial. 💈✂️`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodedMessage}`;

    setGeneratedWaLink(waUrl);
    setRawMessageText(message);
    setIsSuccessModalOpen(true);

    // Open WhatsApp in a new tab
    window.open(waUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 flex flex-col selection:bg-gold-500/30 selection:text-gold-200">
      {/* 1. Header / Hero Section */}
      <Header onStartBooking={handleScrollToBooking} />

      {/* 2. Main Booking Wizard Section */}
      <main ref={bookingSectionRef} className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Step Navigation Progress */}
        <StepIndicator
          currentStep={currentStep}
          setStep={(step) => setCurrentStep(step)}
          completedSteps={completedSteps}
        />

        {/* Wizard & Sticky Summary Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-6">
          {/* Left / Main Column: Active Step */}
          <div className="lg:col-span-8 bg-[#111114]/90 rounded-3xl p-6 sm:p-8 border border-zinc-800/90 shadow-2xl backdrop-blur-md">
            {currentStep === 1 && (
              <ServiceStep
                selectedService={selectedService}
                onSelectService={(service) => {
                  setSelectedService(service);
                }}
                onNext={() => setCurrentStep(2)}
              />
            )}

            {currentStep === 2 && (
              <BarberStep
                selectedBarber={selectedBarber}
                onSelectBarber={(barber) => {
                  setSelectedBarber(barber);
                }}
                onNext={() => setCurrentStep(3)}
                onPrev={() => setCurrentStep(1)}
              />
            )}

            {currentStep === 3 && (
              <DateTimeStep
                selectedDate={selectedDate}
                onSelectDate={(date) => setSelectedDate(date)}
                selectedTime={selectedTime}
                onSelectTime={(time) => setSelectedTime(time)}
                onNext={() => setCurrentStep(4)}
                onPrev={() => setCurrentStep(2)}
              />
            )}

            {currentStep === 4 && (
              <ClientStep
                clientData={clientData}
                onChangeClientData={handleClientDataChange}
                onSubmitBooking={handleBookingSubmit}
                onPrev={() => setCurrentStep(3)}
                selectedService={selectedService}
                selectedBarber={selectedBarber}
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                error={errorMessage}
              />
            )}
          </div>

          {/* Right Column: Live Booking Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-8">
            <BookingSummary
              selectedService={selectedService}
              selectedBarber={selectedBarber}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              clientData={clientData}
              currentStep={currentStep}
              setStep={(step) => setCurrentStep(step)}
              onSubmitBooking={handleBookingSubmit}
            />
          </div>
        </div>
      </main>

      {/* 3. Location, Hours & Payment Info */}
      <LocationHours />

      {/* 4. Customer Reviews */}
      <Reviews />

      {/* 5. FAQs */}
      <FAQSection />

      {/* 6. Footer */}
      <Footer />

      {/* 7. Success Confirmation Modal */}
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        bookingDetails={{
          service: selectedService,
          barber: selectedBarber,
          date: selectedDate,
          time: selectedTime,
          client: clientData
        }}
        waLink={generatedWaLink}
        rawMessage={rawMessageText}
      />
    </div>
  );
}
