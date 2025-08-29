// components/lib/index.jsx
"use client";
import { getCartToken } from "@/utlis/cartToken";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function Lib() {
  const pathname = usePathname();
  const lastScrollY = useRef(0);
  const headerRef = useRef(null);

  // Initialize on mount
  useEffect(() => {
    const init = async () => {
      if (typeof window !== "undefined") {
        await import("bootstrap/dist/js/bootstrap.esm");
        getCartToken();
        initWow();
      }
    };
    init();
  }, []);

  // Scroll effects
  useEffect(() => {
    const handleScroll = () => {
      if (headerRef.current) {
        headerRef.current.classList.toggle("bg-black", window.scrollY > 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll direction
  useEffect(() => {
    const handleScrollDirection = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 250) {
        const direction = currentScrollY > lastScrollY.current ? "down" : "up";
        setScrollDirection(direction);
      } else {
        setScrollDirection("down");
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScrollDirection);
    return () => window.removeEventListener("scroll", handleScrollDirection);
  }, [pathname]);

  // Initialize WOW.js
  const initWow = () => {
    const WOW = require("@/utlis/wow");
    new WOW.default({ mobile: false, live: false }).init();
  };

  return null;
}
