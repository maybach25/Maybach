import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import NewHeader from "@/components/headers/newHeader/NewHeader";
import Topbar6 from "@/components/headers/Topbar6";
import ForgotPass from "@/components/otherPages/ForgotPass";
import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";

export const metadata = {
  title:
    "Forgot Password || MAYBACH - Multipurpose React Nextjs eCommerce Template",
  description: "MAYBACH - Multipurpose React Nextjs eCommerce Template",
};

export default function ForgotPasswordPage() {
  const t = useTranslations("ForgotPasswordPage");
  return (
    <>
      <NewHeader />
      <div
        className="page-title"
        style={{
          backgroundImage: "url(/images/section/page-title.jpg)",
          paddingTop: 130,
        }}
      >
        <div className="container-full">
          <div className="row">
            <div className="col-12">
              <h3 className="heading text-center">{t("heading")}</h3>
              <ul className="breadcrumbs d-flex align-items-center justify-content-center">
                <li>
                  <Link className="link" href={`/`}>
                    {t("breadcrumbs.homepage")}
                  </Link>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>
                  <a className="link" href="#">
                    {t("breadcrumbs.pages")}
                  </a>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>{t("breadcrumbs.forgotPassword")}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <ForgotPass />
      <Footer1 />
    </>
  );
}
