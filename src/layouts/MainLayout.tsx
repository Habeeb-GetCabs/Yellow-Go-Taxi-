import React from 'react';
import { Phone, MessageCircle, Car } from 'lucide-react';
import { business, hasConfirmedPhone, hasConfirmedWhatsapp } from '../config/business';
import { trackEvent } from '../config/analytics';
import { sanitizeWhatsappNumber } from '../utils/whatsapp';

export interface MainLayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const cleanWa = sanitizeWhatsappNumber(business.whatsapp);
  const phone = business.phone.replace(/[^\\d+]/g, '');

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F1] text-[#263241]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[#FFC400] focus:px-4 focus:py-2 focus:font-bold">
        Skip to main content
      </a>
      <header className="sticky top-0 z-40 border-b border-[#D8DFE8] bg-white shadow-xs">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a href="/" aria-label="Yellow Go Taxi Home" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5B800] bg-[#FFC400] text-[#111820]">
              <Car className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="leading-none">
              <span className="block text-base font-extrabold text-[#111820]">Yellow</span>
              <span className="mt-0.5 block text-xs font-extrabold text-[#111820]">Go Taxi</span>
            </span>
          </a>
          {hasConfirmedPhone() && (
            <a href={`tel:${phone}`} onClick={() => trackEvent('phone_click', { location: 'header' })}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F5B800] bg-[#FFC400] px-4 py-2 text-xs font-extrabold text-[#111820] sm:text-sm">
              <Phone className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{business.phone}</span>
            </a>
          )}
        </div>
      </header>

      <main id="main-content" className="flex-1">{children}</main>

      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5">
        {hasConfirmedPhone() && (
          <a href={`tel:${phone}`} onClick={() => trackEvent('phone_click', { location: 'floating_bottom_cta' })}
            aria-label={`Call Yellow Go Taxi at ${business.phone}`}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FFC400] px-4 py-3 text-xs font-extrabold text-[#111820] shadow-lg ring-2 ring-white sm:text-sm">
            <Phone className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>Call Now</span>
          </a>
        )}
        {hasConfirmedWhatsapp() && cleanWa && (
          <a href={`https://wa.me/${cleanWa}`} target="_blank" rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'floating_bottom_cta' })}
            aria-label="Chat with Yellow Go Taxi on WhatsApp"
            className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-2 rounded-full bg-[#138443] px-3.5 py-3 text-xs font-extrabold text-white shadow-lg ring-2 ring-white sm:px-4 sm:text-sm">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        )}
      </div>

      <footer className="border-t-4 border-[#FFC400] bg-[#111820] px-4 py-6 pb-24 text-center text-xs text-slate-300 sm:pb-8">
        © {new Date().getFullYear()} {business.name}. {business.city}, {business.state}, {business.country}.
      </footer>
    </div>
  );
};
