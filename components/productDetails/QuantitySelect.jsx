"use client";

import { useTranslations } from "next-intl";
import { toast } from "react-toastify";

export default function QuantitySelect({
  setQuantity = () => {},
  styleClass = "",
  maxQty,
  quantity = maxQty > 0 ? 1 : 0,
}) {
  const t = useTranslations("products");

  return (
    <>
      <div className={`wg-quantity ${styleClass} `}>
        <span
          className="btn-quantity btn-decrease"
          onClick={() => setQuantity(quantity > 1 ? quantity - 1 : quantity)}
          role="button"
          tabIndex={0}
        >
          -
        </span>
        <input
          className="quantity-product"
          type="number"
          name="number"
          value={quantity}
          onChange={(e) => {
            const value = parseInt(e.target.value, 10);
            if (!isNaN(value) && value > 0) {
              setQuantity(value);
            }
          }}
        />
        <span
          className="btn-quantity btn-increase"
          onClick={() =>
            maxQty > quantity
              ? setQuantity(quantity + 1)
              : toast.warning(t("out_of_stoke"))
          }
          role="button"
          tabIndex={0}
        >
          +
        </span>
      </div>
    </>
  );
}
