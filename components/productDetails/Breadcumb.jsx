"use client";
import React from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
export default function Breadcumb({ p }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const someState = searchParams.get("someState");
  const product = someState ? JSON.parse(someState) : p;
  const t = useTranslations("common");
  return (
    <div style={{ paddingTop: 150 }} className="tf-breadcrumb mt-5">
      <div className="container">
        <div className="tf-breadcrumb-wrap">
          <div className="tf-breadcrumb-list">
            <Link href={`/`} className="text text-caption-1">
              {t("homepage")}
            </Link>

            <i className="icon icon-arrRight" />
            <span className="text text-caption-1">{product?.title}</span>
          </div>
          {/* <div className="tf-breadcrumb-prev-next">
            <Link
              href={`/${pathname.split("/")[1]}/${
                product.id <= 1 ? 1 : product.id - 1
              }`}
              className="tf-breadcrumb-prev"
            >
              <i className="icon icon-arrLeft" />
            </Link>
            <a href="#" className="tf-breadcrumb-back">
              <i className="icon icon-squares-four" />
            </a>
            <Link
              href={`/${pathname.split("/")[1]}/${
                product.id >= allProducts.length ? 1 : product.id + 1
              }`}
              className="tf-breadcrumb-next"
            >
              <i className="icon icon-arrRight" />
            </Link>
          </div> */}
        </div>
      </div>
    </div>
  );
}
