"use client";

import apiClient from "@/services/apiClient";
import { useEffect, useState } from "react";
import RangeSlider from "react-range-slider-input";
import { toast } from "react-toastify";
import { useTranslations } from "next-intl";

export default function FilterModal({ allProps, productMain }) {
  const t = useTranslations("filterModal");
  const [options, setOptions] = useState([]);
  const [colors, setColors] = useState({});
  const [sizes, setSizes] = useState({});
  const [loading, setLoading] = useState(false);
  const locale = localStorage.getItem("locale");

  const availabilityOptions = [
    { id: "all", label: t("availability.all"), count: 0, value: "all" },
    { id: "inStock", label: t("availability.inStock"), count: 0, value: "in" },
    {
      id: "outStock",
      label: t("availability.outOfStock"),
      count: 0,
      value: "out",
    },
  ];

  useEffect(() => {
    const fetchOptions = async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get(`/options`);
        if (data.success) {
          setOptions(data.data);
        }
      } catch (error) {
        console.error("Error fetching options:", error);
        toast.error(error?.response?.data.message || error?.data.message);
      } finally {
        setLoading(false);
      }
    };
    fetchOptions();
  }, [t]);

  useEffect(() => {
    const sizesObj = options.filter((o) => !o.is_color)[0];
    const colorsObj = options.filter((o) => o.is_color)[0];
    if (sizesObj) {
      setSizes(sizesObj);
    }
    if (colorsObj) {
      setColors(colorsObj);
    }
  }, [options]);
  

  return (
    <div className="offcanvas offcanvas-start canvas-filter" id="filterShop">
      <div className="canvas-wrapper">
        <div className="canvas-header">
          <h5>{t("title")}</h5>
          <span
            className="icon-close icon-close-popup"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
        <div className="canvas-body">
          <div className="widget-facet facet-price">
            <h6 className="facet-title">{t("price.title")}</h6>
            <RangeSlider
              min={1}
              max={10000}
              value={allProps.price}
              onInput={(value) => allProps.setPrice(value)}
            />
            <div
              className={`box-price-product mt-3 ${
                locale == "ar" &&
                "d-flex justify-content-between flex-row-reverse"
              }`}
            >
              <div className="box-price-item">
                <span className="title-price">{t("price.min")}</span>
                <div
                  className="price-val"
                  id="price-min-value"
                  // data-currency="$"
                >
                  {allProps.price[0]}
                </div>
              </div>
              <div className="box-price-item">
                <span className="title-price">{t("price.max")}</span>
                <div
                  className="price-val"
                  id="price-max-value"
                  // data-currency="$"
                >
                  {allProps.price[1]}
                </div>
              </div>
            </div>
          </div>
          <div className="widget-facet facet-size">
            <h6 className="facet-title">{t("size.title")}</h6>
            <div className="facet-size-box size-box">
              {sizes?.values?.slice(0, 10).map((size, index) => (
                <span
                  key={index}
                  onClick={() => allProps.setSize([sizes?.id, size.id])}
                  className={`size-item size-check ${
                    allProps.size[1] === size.id ? "active" : ""
                  }`}
                >
                  {size.name}
                </span>
              ))}
            </div>
          </div>
          <div className="widget-facet facet-color">
            <h6 className="facet-title">{t("color.title")}</h6>
            <div className="facet-color-box">
              {colors?.values?.map((color, index) => (
                <div
                  onClick={() => allProps.setColor([colors?.id, color.id])}
                  key={index}
                  className={`color-item color-check ${
                    color.id == allProps.color[1] ? "active" : ""
                  }`}
                >
                  <span
                    style={{ background: color.color }}
                    className={`color ${color?.color}`}
                  />
                  {color.name}
                </div>
              ))}
            </div>
          </div>
          <div className="widget-facet facet-fieldset">
            <h6 className="facet-title">{t("availability.title")}</h6>
            <div className="box-fieldset-item">
              {availabilityOptions.map((option, index) => (
                <fieldset
                  key={index}
                  className="fieldset-item"
                  onClick={() => allProps.setAvailability(option)}
                >
                  <input
                    type="radio"
                    name="availability"
                    className="tf-check"
                    readOnly
                    checked={allProps.availability.id === option.id}
                  />
                  <label>{option.label}</label>
                </fieldset>
              ))}
            </div>
          </div>
        </div>
        <div className="canvas-bottom">
          <button
            id="reset-filter"
            onClick={allProps.clearFilter}
            className="tf-btn btn-reset"
          >
            {t("reset")}
          </button>
        </div>
      </div>
    </div>
  );
}
