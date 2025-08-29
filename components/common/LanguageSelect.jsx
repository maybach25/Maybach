"use client";
import { useTranslations } from "next-intl";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

export default function LanguageSelect({
  parentClassName = "image-select center style-default type-languages",
  topStart = false,
  type,
}) {
  const t = useTranslations("language");
  const languageOptions = [
    { id: "en", label: t("en"), flag: "/images/us.svg" },
    { id: "ar", label: t("ar"), flag: "/images/uae.svg" },
  ];
  const [selected, setSelected] = useState(languageOptions[0]);
  const [isDDOpen, setIsDDOpen] = useState(false);
  const languageSelect = useRef();

  // Initialize language from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("locale");
      if (savedLang) {
        const foundLang = languageOptions.find((lang) => lang.id === savedLang);
        if (foundLang) setSelected(foundLang);
      }
    }
  }, []);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        languageSelect.current &&
        !languageSelect.current.contains(event.target)
      ) {
        setIsDDOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleLanguageChange = (lang) => {
    setSelected(lang);
    localStorage.setItem("locale", lang.id);
    document.cookie = `NEXT_LOCALE=${lang.id}; path=/`;
    setIsDDOpen(false);
    window.location.reload();
  };

  return (
    <div
      className={`dropdown bootstrap-select ${parentClassName} ${
        topStart ? "" : "dropup"
      }`}
      onClick={() => setIsDDOpen((pre) => !pre)}
      ref={languageSelect}
    >
      <select
        className="image-select center style-default type-languages "
        tabIndex="null"
        value={selected.id}
        onChange={(e) => {
          const lang = languageOptions.find((l) => l.id === e.target.value);
          if (lang) handleLanguageChange(lang);
        }}
      >
        {languageOptions.map((option, i) => (
          <option key={i} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>

      <button
        type="button"
        tabIndex={-1}
        className={`btn dropdown-toggle btn-light  ${isDDOpen ? "show" : ""}`}
      >
        <div className="filter-option text-white">
          <div className="filter-option-inner">
            <div
              className={`filter-option-inner-inner d-flex align-items-center ${
                type == "mobile" ? "text-black" : "text-white"
              } gap-1`}
            >
              <Image
                className="inline-block"
                src={selected.flag}
                width={15}
                height={15}
                alt={`${selected.name} flag`}
                onError={(e) => {
                  e.target.src = "/images/defualt-image.jpg";
                }}
              />
              <span> {selected.label}</span>
            </div>
          </div>
        </div>
      </button>

      <div
        className={`dropdown-menu ${isDDOpen ? "show" : ""}`}
        style={{
          maxHeight: "899.688px",
          overflow: "hidden",
          minHeight: 0,
          position: "absolute",
          inset: topStart ? "" : "auto auto 0px 0px",
          margin: 0,
          transform: `translate(0px, ${topStart ? 22 : -20}px)`,
        }}
        data-popper-placement={`${!topStart ? "top" : "bottom"}-start`}
      >
        <div
          className="inner show"
          style={{
            maxHeight: "869.688px",
            // overflowY: "auto",
            // minHeight: 0,
          }}
        >
          <ul
            className="dropdown-menu inner show"
            role="presentation"
            style={{ marginTop: 0, marginBottom: 0}}
          >
            {languageOptions.map((lang, i) => (
              <li
                key={i}
                onClick={() => handleLanguageChange(lang)}
                className={`${
                  selected.id === lang.id ? "active selected" : ""
                }`}
              >
                <a
                  className={`dropdown-item text-black d-flex justify-content-end  ${
                    selected.id === lang.id ? "active selected" : ""
                  }`}
                >
                  <div className="d-flex align-items-center gap-1">
                    <Image
                      src={lang.flag}
                      width={15}
                      height={15}
                      alt={`${lang.label} flag`}
                      onError={(e) => {
                        e.target.src = "/images/defualt-image.jpg";
                      }}
                    />
                    <span className="text">{lang.label}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
