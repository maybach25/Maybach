import Footer1 from "@/components/footers/Footer1";
import NewHeader from "@/components/headers/newHeader/NewHeader";
import Contact1 from "@/components/otherPages/Contact1";
import StoreLocations2 from "@/components/otherPages/StoreLocations2";
import { getTranslations } from "next-intl/server";
import { cookies } from "next/headers";
import Link from "next/link";
import React from "react";

export const metadata = {
  title:
    "Store locator || Maybach",
  description: "",
};

export default async function StorelistPage2() {
  const t = await getTranslations("contactUs.store_locator");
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
      <div className="pt-5">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.712380803123!2d-74.00594108459235!3d40.712775279328264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a3168ef8b1f%3A0xe28a875ee38c8ed1!2sNew+York%2C+NY%2C+USA!5e0!3m2!1sen!2s!4v1617203294845!5m2!1sen!2s"
          width={600}
          height={450}
          style={{ border: 0, width: "100%" }}
          allowFullScreen=""
          loading="lazy"
        />
      </div>
      <StoreLocations2 />
      <Footer1 />
    </>
  );
}
