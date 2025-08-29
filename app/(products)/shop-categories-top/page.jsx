import Products2 from "@/components/common/Products2";
import Footer1 from "@/components/footers/Footer1";
import NewHeader from "@/components/headers/newHeader/NewHeader";
import Products1 from "@/components/products/Products1";
import ShopCategories from "@/components/products/ShopCategories";
import { getTranslations } from "next-intl/server";
import { cookies } from "next/headers";
import Link from "next/link";
import React from "react";

export default async function ShopCategoriesTopPage1() {
  const t = await getTranslations("products");
  const tCommon = await getTranslations("common");
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get("NEXT_LOCALE")?.value;
  const dir = cookieLocale == "en" ? "ltr" : "rtl";

  return (
    <>
      <NewHeader />
      <div
        dir={dir}
        className="page-title "
        style={{
          backgroundImage: "url(/images/section/page-title.jpg)",
          paddingTop: 150,
        }}
      >
        <div className="container-full">
          <div className="row">
            <div className="col-12">
              <h3 className="heading text-center">{t("title")}</h3>
              <ul
                className={`breadcrumbs d-flex ${
                  dir == "rtl" && "flex-row-reverse"
                } align-items-center justify-content-center`}
              >
                <li>{t("title")}</li>
                <li>
                  {dir == "rtl" ? (
                    <i className="icon-arrLeft" />
                  ) : (
                    <i className="icon-arrRight" />
                  )}
                </li>
                <li>
                  <Link className="link" href={`/`}>
                    {tCommon("homepage")}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <ShopCategories />
      <Products1 parentClass="flat-spacing pt-0" />
      {/* <Products2 parentClass="flat-spacing pt-0" /> */}
      <Footer1 />
    </>
  );
}
