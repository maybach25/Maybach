"use client";
import Image from "next/image";
import React from "react";
import defImage from "@/public/images/defualt-image.jpg";
import Link from "next/link";
import AddToWishlist from "./AddToWishlist";
import { useTranslations } from "next-intl";

function Slide({ item }) {
  const t = useTranslations("nav");
  // Safe image getter function
  const getImage = (img) => img || defImage;

  return (
    <div className="row g-0 h-100">
      {/* Main Image Section */}
      <div
        style={{ position: "relative", height: "600px" }}
        className="col-lg-8"
      >
        <Image
          src={getImage(item.image)}
          alt={item.name || "Product showcase"}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        <div className="position-absolute bottom-0 start-0 p-5">
          <h5 className={item.image ? "text-white" : "text-black"}>
            {item.name}
          </h5>
          <Link
            href={`/category/${item.slug}` || "/"}
            className="border border-white btn hover-overlay rounded-0 text-uppercase letter-1 text-white mt-3 hover-button"
          >
            {t("shopNow")}
          </Link>
        </div>
      </div>

      {/* Side Products Section */}
      <div className="col-lg-4 d-flex flex-lg-column p-0 gap-5 overflow-hidden">
        {item.products?.map((p) => (
          <div
            key={p.id}
            className="w-100 h-100 d-flex flex-column"
            style={{ background: "#F4F4F4", minHeight: "275px" }}
          >
            {/* Product Image */}
            <div
              style={{ position: "relative", height: "150px" }}
              className="card-img overflow-hidden flex-grow-1 card-product"
            >
              <Image
                src={getImage(p.image)}
                alt={p.name || "Product image"}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <AddToWishlist product_id={p.id} />
            </div>

            {/* Product Details */}
            <div className="p-3 text-start flex-grow-1 d-flex flex-column">
              <p
                style={{ fontSize: 14, fontWeight: 500 }}
                className="p-0 lh-sm text-uppercase letter-1 mb-1"
              >
                {p.name || "Product Name"}
              </p>
              {p.summary && (
                <p style={{ fontSize: 14 }} className="lh-sm mt-1 mb-2">
                  {p.summary}
                </p>
              )}
              <span className="d-block h-2px bg-black my-2 w-50px"></span>
              <div className="mt-auto">
                <div
                  style={{ fontSize: 14 }}
                  className="d-flex align-items-center gap-1"
                >
                  {p.price && p.new_price && (
                    <div className="text-decoration-line-through text-muted">
                      {p.price}
                    </div>
                  )}
                  <div className="fw-bolder">
                    {p.new_price || p.price || "Price not available"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Slide;
