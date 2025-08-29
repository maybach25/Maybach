import Image from "next/image";
import React from "react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import NewHeader from "@/components/headers/newHeader/NewHeader";
import Footer1 from "@/components/footers/Footer1";
export const metadata = {
  title:
    "Page Not Found || MAYBACH - Multipurpose React Nextjs eCommerce Template",
  description: "MAYBACH - Multipurpose React Nextjs eCommerce Template",
};

export default async function PageNotFoundPage() {
  const t = await getTranslations("NotFoundPage");

  return (
    <>
      <NewHeader />
      <section className="flat-spacing page-404" dir="rtl">
        <div className="container">
          <div className="page-404-inner">
            <div className="image">
              <Image
                className="lazyload"
                data-src="/images/section/404.png"
                alt="Image"
                src="/images/section/404.png"
                width={679}
                height={701}
              />
            </div>
            <div className="content">
              <div className="heading">{t("oops")}</div>
              <div>
                <h2 className="title mb_4">{t("title")}</h2>
                <div className="text body-text-1 text-secondary">
                  {t("description")}
                </div>
              </div>
              <Link href={`/`} className="tf-btn btn-fill">
                <span className="text text-button">{t("backToHome")}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer1 />
    </>
  );
}
