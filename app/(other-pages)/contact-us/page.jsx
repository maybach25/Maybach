import Footer1 from "@/components/footers/Footer1";
import NewHeader from "@/components/headers/newHeader/NewHeader";
import Contact1 from "@/components/otherPages/Contact1";
import { getTranslations } from "next-intl/server";
import { cookies } from "next/headers";
import Link from "next/link";

async function ContactUs() {
  const t = await getTranslations("contactUs");
  const tCommon = await getTranslations("common");
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get("NEXT_LOCALE")?.value;
  const dir = cookieLocale == "en" ? "ltr" : "rtl";

  return (
    <>
      <NewHeader />
      <div
        dir={dir}
        className="page-title mb-5"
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
      <Contact1 />
      <Footer1 />
    </>
  );
}

export default ContactUs;
