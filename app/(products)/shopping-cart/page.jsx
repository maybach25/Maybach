import Footer1 from "@/components/footers/Footer1";
import NewHeader from "@/components/headers/newHeader/NewHeader";
import RecentProducts from "@/components/otherPages/RecentProducts";
import ShopCart from "@/components/otherPages/ShopCart";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import React from "react";

export const metadata = {
  title:
    "Shopping Cart || MAYBACH - Multipurpose React Nextjs eCommerce Template",
  description: "MAYBACH - Multipurpose React Nextjs eCommerce Template",
};

export default async function ShopingCartPage() {
  const t = await getTranslations("cart");
  const tCommon = await getTranslations("common");
  return (
    <>
      <NewHeader />
      <div
        className="page-title "
        style={{
          backgroundImage: "url(/images/section/page-title.jpg)",
          paddingTop: 130,
        }}
      >
        <div className="container">
          <h3 className="heading text-center">{t("shoppingCart")}</h3>
          <ul className="breadcrumbs d-flex align-items-center justify-content-center">
            <li>
              <Link className="link" href={`/`}>
                {tCommon("homepage")}
              </Link>
            </li>
            <li>
              <i className="icon-arrRight" />
            </li>
            <li>
              <Link className="link" href={`/shop-categories-top`}>
                {t('shop')}
              </Link>
            </li>
            <li>
              <i className="icon-arrRight" />
            </li>
            <li>{t("shoppingCart")}</li>
          </ul>
        </div>
      </div>

      <ShopCart />
      {/* <RecentProducts /> */}
      <Footer1 />
    </>
  );
}
