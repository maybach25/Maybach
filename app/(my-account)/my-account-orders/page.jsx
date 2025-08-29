import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import NewHeader from "@/components/headers/newHeader/NewHeader";
import Topbar6 from "@/components/headers/Topbar6";
import AccountSidebar from "@/components/my-account/AccountSidebar";
import Information from "@/components/my-account/Information";
import Orders from "@/components/my-account/Orders";
import Orers from "@/components/my-account/Orders";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import React from "react";

export const metadata = {
  title:
    "My Account Orders || MAYBACH - Multipurpose React Nextjs eCommerce Template",
  description: "MAYBACH - Multipurpose React Nextjs eCommerce Template",
};

export default async function MyAccountOrdersPage() {
  const t = await getTranslations("account.myAccountPage");
  return (
    <>
      <NewHeader />
      <>
        {/* page-title */}
        <div
          className="page-title"
          style={{
            backgroundImage: "url(/images/section/page-title.jpg)",
            paddingTop: 150,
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
                  <li>{t("breadcrumbs.myAccount")}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* /page-title */}

        <div className="btn-sidebar-account">
          <button data-bs-toggle="offcanvas" data-bs-target="#mbAccount">
            <i className="icon icon-squares-four" />
          </button>
        </div>
      </>

      <section className="flat-spacing">
        <div className="container">
          <div className="my-account-wrap">
            <AccountSidebar />
            <Orders />
          </div>
        </div>
      </section>
      <Footer1 />
    </>
  );
}
