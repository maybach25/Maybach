'use client';
import { useEffect } from 'react';

export default function SizeSelect({
  name,
  options,
  setSelectedSize,
  selectedSize,
}) {
  const handleChange = (option) => {
    setSelectedSize(option);
    // router.push(`/product-detail/${option.product_slug}`);
  };

  // useEffect(() => {
  //   setSelectedSize(options && options[0].name);
  // }, []);
  return (
    <div className="variant-picker-item my-3">
      <div className="d-flex justify-content-between mb_12">
        <div className="variant-picker-label">
          {name}:
          {/* <span className="text-title variant-picker-label-value">
            {selectedSize}
          </span> */}
        </div>
      </div>
      <div className="variant-picker-values gap12">
        {options?.map((o, i) => (
          <div
            key={i}
            onClick={() => o.quantity && handleChange(o)}
            className={`${o.quantity == 0 ? 'disabled opacity-75' : ''}`}
          >
            <input
              type="radio"
              id={i}
              checked={selectedSize?.name === o.name}
              disabled={true}
              readOnly
              className="cursor-auto"
            />
            <label
              style={{ height: 30, width: 30 }}
              // className={`style-text size-btn ${
              //   disabled ? "type-disable" : ""
              // }`}
              className={`style-text size-btn ${
                o.quantity == 0 ? 'type-disable' : ''
              }`}
              htmlFor={i}
              data-value={o.name}
              // data-price={price}
            >
              <span className="text-title">{o.name}</span>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
