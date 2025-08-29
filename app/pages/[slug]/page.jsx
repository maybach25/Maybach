export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import React from "react";
import NewHeader from "@/components/headers/newHeader/NewHeader";
import Footer1 from "@/components/footers/Footer1";
import { PageService } from "@/services/page.service";
import { getTranslations } from "next-intl/server";
import { cookies } from "next/headers";
import Link from "next/link";
import Cookies from "js-cookie";

export default async function DynamicPage({ params }) {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get("NEXT_LOCALE")?.value;
  const dir = cookieLocale == "en" ? "ltr" : "rtl";
  const page = await PageService.getPageById(params.slug,cookieLocale);
  const tCommon = await getTranslations("common");

  if (!page) return notFound();

  return (
    <>
      <NewHeader />
      <div
        className="page-title "
        style={{
          backgroundImage: "url(/images/section/page-title.jpg)",
          paddingTop: 150,
        }}
      >
        <div className="container-full">
          <div className="row">
            <div className="col-12">
              <h3 className="heading text-center">{page.title}</h3>
              <ul
                className={`breadcrumbs d-flex ${
                  dir == "rtl" && "flex-row-reverse"
                } align-items-center justify-content-center`}
              >
                <li>{page.title}</li>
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

      <section className="container py-5">
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </section>

      <Footer1 />
    </>
  );
}
