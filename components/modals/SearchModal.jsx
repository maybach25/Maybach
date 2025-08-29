"use client";
import React, { useState, useEffect, useRef } from "react";
import apiClient from "@/services/apiClient";
import ProductCard1 from "../productCards/ProductCard1";
import { useTranslations } from "next-intl";
import { toast } from "react-toastify";

export default function SearchModal() {
  const t = useTranslations("search");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const lastSearchedTerm = useRef("");
  const locale =
    typeof window !== "undefined" ? localStorage.getItem("locale") : "en";
  const isRTL = locale === "ar";

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchTerm.length >= 3 && searchTerm !== lastSearchedTerm.current) {
        fetchSearchResults(searchTerm);
      }
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  const fetchSearchResults = async (term) => {
    try {
      setLoading(true);
      const { data } = await apiClient.get(`/products?key=${term}`);
      const mappedResults = (data.data || []).map((item) => ({
        ...item,
        imgSrc: item.image,
        imgHover: item.gallery?.[0] || item.image,
        title: item.name,
      }));
      setSearchResults(mappedResults);
      lastSearchedTerm.current = term;
    } catch (error) {
      console.error("Search error", error);
      toast.error(error.response?.data.message || error?.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="modal fade modal-search"
      id="search"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="d-flex justify-content-between align-items-center">
            <h5>{t("title")}</h5>
            <span
              className="icon-close icon-close-popup"
              data-bs-dismiss="modal"
            />
          </div>

          <form className="form-search" onSubmit={(e) => e.preventDefault()}>
            <fieldset className="text">
              <input
                type="text"
                placeholder={t("placeholder")}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  if (e.target.value.length < 3) {
                    setSearchResults([]);
                    lastSearchedTerm.current = "";
                  }
                }}
              />
            </fieldset>
            <button type="submit">
              <svg
                className="icon"
                width={20}
                height={20}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={isRTL ? { transform: "scaleX(-1)" } : {}}
              >
                <path
                  d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z"
                  stroke="#181818"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21.35 21.0004L17 16.6504"
                  stroke="#181818"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>

          <div className="search-results-wrapper">
            {searchResults.length > 0 && (
              <div className="tf-grid-layout tf-col-2 lg-col-3 xl-col-4">
                {searchResults.map((product, i) => (
                  <ProductCard1 product={product} key={i} />
                ))}
              </div>
            )}

            {searchTerm.length >= 3 &&
              !loading &&
              searchResults.length === 0 && (
                <p className="text-center py-4">{t("noResults")}</p>
              )}

            {loading && (
              <div className="text-center py-4">
                <div className="spinner-border text-black" role="status">
                  <span className="visually-hidden">{t("loading")}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
