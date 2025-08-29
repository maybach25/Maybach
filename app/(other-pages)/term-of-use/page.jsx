import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Topbar6 from "@/components/headers/Topbar6";
import Terms from "@/components/otherPages/Terms";
import React from "react";
import Link from "next/link";
import NewHeader from "@/components/headers/newHeader/NewHeader";
export const metadata = {
  title:
    "Terms of Use || MAYBACH - Multipurpose React Nextjs eCommerce Template",
  description: "MAYBACH - Multipurpose React Nextjs eCommerce Template",
};

export default function TermsOfUsePage() {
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
              <h3 className="heading text-center">Terms of use</h3>
              <ul className="breadcrumbs d-flex align-items-center justify-content-center">
                <li>
                  <Link className="link" href={`/`}>
                    Homepage
                  </Link>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>
                  <a className="link" href="#">
                    Pages
                  </a>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>Terms of use</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Terms />
      <Footer1 />
    </>
  );
}
