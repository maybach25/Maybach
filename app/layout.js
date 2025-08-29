'use client';

import { usePathname } from 'next/navigation';
import '../public/scss/main.scss';
import 'photoswipe/style.css';
import 'react-range-slider-input/dist/style.css';
import '../public/css/image-compare-viewer.min.css';
import { useEffect, useState } from 'react';
import ScrollTop from '@/components/common/ScrollTop';
import Context from '@/context/Context';
import CartModal from '@/components/modals/CartModal';
import QuickView from '@/components/modals/QuickView';
import QuickAdd from '@/components/modals/QuickAdd';
import Compare from '@/components/modals/Compare';
import MobileMenu from '@/components/modals/MobileMenu';
import NewsLetterModal from '@/components/modals/NewsLetterModal';
import SearchModal from '@/components/modals/SearchModal';
import SizeGuide from '@/components/modals/SizeGuide';
import Wishlist from '@/components/modals/Wishlist';
import DemoModal from '@/components/modals/DemoModal';
import Categories from '@/components/modals/Categories';
import ToastifyComp from '@/components/ToastifyComp';
import InitCartTokenClient from '@/components/initCartToken';
import { NextIntlClientProvider } from 'next-intl';
import RtlToggler from '@/components/common/RtlToggler';

// Dynamically import messages to avoid SSR issues
const loadMessages = async (locale) => {
  try {
    return (await import(`@/messages/${locale}.json`)).default;
  } catch (error) {
    console.error(`Failed to load messages for locale: ${locale}`, error);
    return (await import(`@/messages/en.json`)).default;
  }
};

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const [locale, setLocale] = useState('en');
  const [messages, setMessages] = useState(null);
  const [scrollDirection, setScrollDirection] = useState('down');

  // Initialize locale and messages
  useEffect(() => {
    const initializeLocale = async () => {
      // Load bootstrap (client-only)
      import('bootstrap/dist/js/bootstrap.esm');

      // Get locale from localStorage if available
      if (typeof window !== 'undefined') {
        const storedLocale = localStorage.getItem('locale') || 'en';
        setLocale(storedLocale);
        // Load messages for the locale
        const loadedMessages = await loadMessages(storedLocale);
        setMessages(loadedMessages);
      }
    };

    initializeLocale();
  }, []);

  // Scroll direction handling
  useEffect(() => {
    setScrollDirection('up');
    const lastScrollY = { current: window.scrollY };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 250) {
        setScrollDirection(
          currentScrollY > lastScrollY.current ? 'down' : 'up',
        );
      } else {
        setScrollDirection('down');
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  // Header background on scroll
  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector('header');
      if (window.scrollY > 100) {
        header?.classList.add('bg-black');
      } else {
        header?.classList.remove('bg-black');
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Header position based on scroll direction
  useEffect(() => {
    const header = document.querySelector('header');
    if (header) {
      header.style.top = '0px';
    }
  }, [scrollDirection]);

  // Close modals on route change
  useEffect(() => {
    const bootstrap = require('bootstrap');

    document.querySelectorAll('.modal.show').forEach((modal) => {
      const modalInstance = bootstrap.Modal.getInstance(modal);
      modalInstance?.hide();
    });

    document.querySelectorAll('.offcanvas.show').forEach((offcanvas) => {
      const offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvas);
      offcanvasInstance?.hide();
    });
  }, [pathname]);

  // Initialize WOW.js
  useEffect(() => {
    const WOW = require('../utils/wow');
    const wow = new WOW.default({ mobile: false, live: false });
    wow.init();
  }, [pathname]);

  // Show loading state while messages are loading
  if (!messages) {
    return (
      <html lang={locale}>
        <body className="preload-wrapper popup-loader">
          <div className="page-loader">
            <div className="loader"></div>
          </div>
        </body>
      </html>
    );
  }

  return (
    <html lang={locale}>
      <body className="preload-wrapper popup-loader">
        <InitCartTokenClient />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Context>
            <div id="wrapper">{children}</div>
            <RtlToggler locale={locale} />
            <CartModal />
            {/* <QuickView /> */}
            {/* <QuickAdd /> */}
            {/* <Compare /> */}
            <MobileMenu />
            <SearchModal />
            <Wishlist />
            {/* <DemoModal /> */}
            {/* <SizeGuide /> */}
            {/* <NewsLetterModal /> */}
          </Context>
          <ToastifyComp />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
