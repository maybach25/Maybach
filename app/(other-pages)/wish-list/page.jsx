import Footer1 from "@/components/footers/Footer1";
import NewHeader from "@/components/headers/newHeader/NewHeader";
import Wishlist from "@/components/otherPages/Wishlist";
import Link from "next/link";
import React from "react";
import { getTranslations } from "next-intl/server";

export default async function WishListPage() {
  const t = await getTranslations("wishlist");

  return (
    <>
      <NewHeader />
      <div
        className="page-title"
        style={{
          backgroundImage: "url(/images/section/page-title.jpg)",
          paddingTop: 150,
        }}
      >
        <div className="container">
          <h3 className="heading text-center">{t("pageTitle")}</h3>
          <ul className="breadcrumbs d-flex align-items-center justify-content-center">
            <li>
              <Link className="link" href={`/`}>
                {t("breadcrumbs.home")}
              </Link>
            </li>
            <li>
              <i className="icon-arrRight" />
            </li>
            <li>
              <Link className="link" href={`/shop-categories-top`}>
                {t("breadcrumbs.shop")}
              </Link>
            </li>
            <li>
              <i className="icon-arrRight" />
            </li>
            <li>{t("breadcrumbs.wishlist")}</li>
          </ul>
        </div>
      </div>

      <Wishlist />

      <Footer1 />
    </>
  );
}
