'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLocale } from '@/components/providers/LocaleProvider';

export default function BackToTopButton() {
  const locale = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.dispatchEvent(new CustomEvent('egead:scroll-to-top'));
    // Fallback if Lenis is not active
    if (typeof window !== 'undefined' && !document.documentElement.classList.contains('lenis')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const label = locale === 'vi' ? 'Cuộn về đầu trang' : 'Back to top';

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label={label}
      title={label}
      className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 w-11 h-11 rounded-full bg-black/85 hover:bg-[#008060] text-white border border-white/20 shadow-lg backdrop-blur-md flex items-center justify-center transition-all duration-300 cursor-pointer ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto hover:scale-110 active:scale-95'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-5 h-5 text-white" />
    </button>
  );
}
