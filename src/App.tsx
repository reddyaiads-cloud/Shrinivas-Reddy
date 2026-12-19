/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { AdminModal } from './components/AdminModal';
import { BookingPage } from './components/BookingPage';
import { CalendarSection } from './components/CalendarSection';
import { ComparisonImageSection } from './components/ComparisonImageSection';
import { EstimateSummarySection } from './components/EstimateSummarySection';
import { FaqCookiesSection } from './components/FaqCookiesSection';
import { FloatingEstimate } from './components/FloatingEstimate';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ServicesSection } from './components/ServicesSection';
import { TopNav } from './components/TopNav';
import { WorkSection } from './components/WorkSection';
import { ensureDefaultAdminSeeded, subscribeBlockedDates } from './lib/store';
import type { ProjectItem, ServiceItem } from './types';

const SESSION_ESTIMATE_KEY = 'bhadra_selected_services_v1';

export default function App() {
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_ESTIMATE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string')
        : [];
    } catch {
      return [];
    }
  });

  const [blockedDates, setBlockedDates] = useState<Set<string>>(() => new Set());
  const [bookingDate, setBookingDate] = useState<string | null>(null);
  const [activeServicePage, setActiveServicePage] = useState<ServiceItem | null>(null);
  const [activeProjectPage, setActiveProjectPage] = useState<ProjectItem | null>(null);

  const [estimatePanelOpen, setEstimatePanelOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_ESTIMATE_KEY, JSON.stringify(selectedServiceIds));
    } catch {
      // ignore storage errors
    }
  }, [selectedServiceIds]);

  useEffect(() => {
    void ensureDefaultAdminSeeded();
    const unsub = subscribeBlockedDates((dates) => {
      setBlockedDates(dates);
    });
    return unsub;
  }, []);

  const scrollToSection = useCallback((id: string) => {
    setActiveServicePage(null);
    setActiveProjectPage(null);
    setBookingDate(null);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }, []);

  const handleToggleService = useCallback((serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  }, []);

  const handleRemoveService = useCallback((serviceId: string) => {
    setSelectedServiceIds((prev) => prev.filter((id) => id !== serviceId));
  }, []);

  // Hide floating estimate pill only during booking form, estimate panel, or admin modal
  const hideFloatingPill = estimatePanelOpen || adminOpen || bookingDate !== null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100svh] bg-[#FAF7F2] text-[#23201B]">
        <AnimatePresence mode="wait">
          {bookingDate ? (
            <BookingPage
              key="booking-page"
              selectedDate={bookingDate}
              selectedServiceIds={selectedServiceIds}
              onToggleService={handleToggleService}
              onBack={() => {
                setBookingDate(null);
                window.setTimeout(() => scrollToSection('calendar'), 60);
              }}
            />
          ) : activeServicePage ? (
            <ServiceDetailPage
              key={`service-${activeServicePage.id}`}
              service={activeServicePage}
              selectedIds={selectedServiceIds}
              onToggleService={handleToggleService}
              onSelectOtherService={(svc) => setActiveServicePage(svc)}
              onCheckAvailability={() => scrollToSection('calendar')}
              onBack={() => scrollToSection('services')}
            />
          ) : activeProjectPage ? (
            <ProjectDetailPage
              key={`project-${activeProjectPage.id}`}
              project={activeProjectPage}
              selectedServiceIds={selectedServiceIds}
              onToggleService={handleToggleService}
              onSelectProject={(proj) => setActiveProjectPage(proj)}
              onCheckAvailability={() => scrollToSection('calendar')}
              onBack={() => scrollToSection('work')}
            />
          ) : (
            <motion.div
              key="main-landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <TopNav
                onNavigate={scrollToSection}
                onOpenAdmin={() => setAdminOpen(true)}
              />

              <main>
                <HeroSection
                  onBookDate={() => scrollToSection('calendar')}
                  onGetEstimate={() => scrollToSection('services')}
                />

                <AboutSection />

                <WorkSection
                  onSelectProject={(project) => setActiveProjectPage(project)}
                />

                <ServicesSection
                  selectedIds={selectedServiceIds}
                  onToggleService={handleToggleService}
                  onSelectService={(service) => setActiveServicePage(service)}
                />

                {/* Selected services list & total estimation after discount */}
                <EstimateSummarySection
                  selectedIds={selectedServiceIds}
                  onRemoveService={handleRemoveService}
                  onBrowseServices={() => scrollToSection('services')}
                  onScrollToCalendar={() => scrollToSection('calendar')}
                />

                {/* Blended static Bhadra vs Others comparison sheet image */}
                <ComparisonImageSection />

                <CalendarSection
                  blockedDates={blockedDates}
                  onSelectAvailableDate={(dateKey) => setBookingDate(dateKey)}
                  onSelectBookedDate={() => showToast('This date is already booked.')}
                />

                {/* FAQs & interactive Cookie Policy as the final section */}
                <FaqCookiesSection />
              </main>

              <Footer onOpenAdmin={() => setAdminOpen(true)} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Floating Estimate Pill & Panel (with comparison inside) */}
        <FloatingEstimate
          selectedIds={selectedServiceIds}
          hidden={hideFloatingPill}
          panelOpen={estimatePanelOpen}
          onPanelOpenChange={setEstimatePanelOpen}
          onRemoveService={handleRemoveService}
          onProceedToBook={() => scrollToSection('calendar')}
          onBrowseServices={() => scrollToSection('services')}
        />

        {/* Admin Panel */}
        <AdminModal
          open={adminOpen}
          onClose={() => setAdminOpen(false)}
          blockedDates={blockedDates}
        />

        {/* Gentle pastel Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.22 }}
              className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4"
            >
              <div className="rounded-full border border-[#DFB8B4] bg-[#F5DFDD] px-5 py-2.5 text-sm font-medium text-[#8C3B36] shadow-lg">
                {toastMessage}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
