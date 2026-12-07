import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BookingPreset } from './components/BookingForm';
import { BookingModal } from './components/BookingModal';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ApproachSection } from './sections/ApproachSection';
import { BookingSection } from './sections/BookingSection';
import { CareTipsSection } from './sections/CareTipsSection';
import { DoctorsSection } from './sections/DoctorsSection';
import { FacialEstheticsSection } from './sections/FacialEstheticsSection';
import { FaqSection } from './sections/FaqSection';
import { FirstVisitSection } from './sections/FirstVisitSection';
import { HeroSection } from './sections/HeroSection';
import { LocationSection } from './sections/LocationSection';
import { PlannerSection } from './sections/PlannerSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { TreatmentsSection } from './sections/TreatmentsSection';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState<BookingPreset | undefined>(undefined);

  const openBookingModal = (preset?: BookingPreset) => {
    setBookingPreset(preset);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8FAFA] text-[#0C2233]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#1F6F78] focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar onOpenBooking={openBookingModal} />

        <main id="main-content" className="flex-1">
          <HeroSection onOpenBooking={openBookingModal} />

          <ApproachSection />

          <TreatmentsSection
            onBookTreatment={(treatmentTitle) =>
              openBookingModal({
                service: treatmentTitle,
                note: `Consultation request for: ${treatmentTitle}`,
              })
            }
          />

          <FacialEstheticsSection
            onBookSkinConsultation={() =>
              openBookingModal({
                service: 'Facial Esthetics & Skin Care',
                note: 'Request: Skin & Facial Esthetics consultation',
              })
            }
          />

          <DoctorsSection
            onBookWithDoctor={(doctorName) =>
              openBookingModal({
                service: 'General Consultation / Not Sure',
                note:
                  doctorName === 'Doctor name to be confirmed'
                    ? 'Request: General dental consultation'
                    : `Preferred doctor: ${doctorName}`,
              })
            }
          />

          <PlannerSection
            onBookFromPlanner={(preset) => openBookingModal(preset)}
          />

          <FirstVisitSection />

          <CareTipsSection />

          <TestimonialsSection />

          <BookingSection preset={bookingPreset} />

          <FaqSection />

          <LocationSection />
        </main>

        <Footer />

        <FloatingActions onOpenBooking={() => openBookingModal()} />

        <BookingModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          preset={bookingPreset}
        />
      </div>
    </MotionConfig>
  );
}
