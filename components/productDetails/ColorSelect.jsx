"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function ColorSelect({ name, colorOptions, showName }) {
  const [activeColor, setActiveColor] = useState(
    colorOptions && colorOptions[0].color
  );
  const router = useRouter();

  const handleSelectColor = (slug) => {
    router.push(`/product-detail/${slug}`);
  };

  return (
    <div className="variant-picker-item">
      {showName && <div className="variant-picker-label mb_4">{name}</div>}
      <div className="variant-picker-values">
        {colorOptions?.map((o, i) => (
          <React.Fragment key={i}>
            <input
              id={i}
              type="radio"
              readOnly
              checked={
                activeColor
                  ? activeColor == o.color
                  : activeColorDefault == o.color
              }
            />
            <label
              style={{ height: 23, width: 23 }}
              onClick={() => {
                handleSelectColor(o.product_slug);
              }}
              className={`hover-tooltip tooltip-bot radius-60 color-btn ${
                activeColor
                  ? activeColor == o.color
                    ? "active"
                    : ""
                  : activeColorDefault == o.color
                  ? "active"
                  : ""
              }`}
              htmlFor={i}
            >
              <span
                style={{ backgroundColor: o.color }}
                className={`btn-checkbox bg-color-${o.color}`}
              />
              <span className="tooltip">{o.name}</span>
            </label>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
