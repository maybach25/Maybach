"use client";

import React from "react";
import { useTranslations } from "next-intl";

export default function FilterMeta({ allProps, productLength }) {
  const t = useTranslations("filterMeta");
  const locale =
    typeof window !== "undefined" ? localStorage.getItem("locale") : "en";
  const isRTL = locale === "ar";

  const getAvailabilityLabel = (availability) => {
    if (availability.id === "inStock") return t("availability.inStock");
    if (availability.id === "outStock") return t("availability.outOfStock");
    return availability.label;
  };

  return (
    <div
      className="meta-filter-shop"
      style={{ direction: isRTL ? "rtl" : "ltr" }}
    >
      <div id="product-count-grid" className="count-text mx-auto">
        {t("productsFound", { count: productLength })}
      </div>

      <div id="applied-filters">
        {allProps.availability != "all" && allProps.availability.label ? (
          <span
            className="filter-tag"
            onClick={() => allProps.setAvailability("All")}
          >
            {getAvailabilityLabel(allProps.availability)}
            <span className="remove-tag icon-close" />
          </span>
        ) : null}

        {/* {allProps.size != "All" ? (
          <span className="filter-tag" onClick={() => allProps.setSize("All")}>
            {allProps.size}
            <span className="remove-tag icon-close" />
          </span>
        ) : null}

        {allProps.color != "All" ? (
          <span
            className="filter-tag color-tag"
            onClick={() => allProps.setColor("All")}
          >
            <span
              className={`color bg-red ${allProps.color.className || ""}`}
            />
            {allProps.color.name}
            <span className="remove-tag icon-close" />
          </span>
        ) : null}

        {allProps.brands.length > 0 && (
          <>
            {allProps.brands.map((brand, i) => (
              <span
                key={i}
                className="filter-tag"
                onClick={() => allProps.removeBrand(brand)}
              >
                {brand}
                <span className="remove-tag icon-close" />
              </span>
            ))}
          </>
        )} */}
      </div>

      {/* {(allProps.availability != "all" ||
        allProps.size != "All" ||
        allProps.color != "All" ||
        allProps.brands.length > 0) && (
        <button
          id="remove-all"
          className="remove-all-filters text-btn-uppercase"
          onClick={allProps.clearFilter}
        >
          {t("removeAll")} <i className="icon icon-close" />
        </button>
      )} */}
    </div>
  );
}
