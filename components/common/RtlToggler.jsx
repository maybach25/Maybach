"use client";

import { useEffect, useState } from "react";

export default function RtlToggler({ locale }) {
  // Initialize state with the value from localStorage, or default to false
  const [isRtl, setIsRtl] = useState(false);
  useEffect(() => {
    const savedRtl = localStorage.getItem("isRtl");
    setIsRtl(savedRtl ? JSON.parse(savedRtl) : false);
  }, []);

  useEffect(() => {
    const handleRtl = (value) => {
      setIsRtl(value);
      // Save the state to localStorage
      localStorage.setItem("isRtl", JSON.stringify(value));
    };
    handleRtl(locale == "ar");
  }, [locale]);

  useEffect(() => {
    if (isRtl) {
      document.body.classList.add("rtl");
      document.dir = "rtl";
    } else {
      document.body.classList.remove("rtl");
      document.dir = "ltr";
    }
  }, [isRtl]);

  return null;
}
