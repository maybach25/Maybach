import Footer1 from "@/components/footers/Footer1";
import NewHeader from "@/components/headers/newHeader/NewHeader";
import Checkout from "@/components/otherPages/Checkout";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function CheckoutPage() {
  const t = useTranslations("checkout.CheckoutPage");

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
              <Link className="link" href={`/shop-categories-top`}>
                {t("breadcrumbs.shop")}
              </Link>
            </li>
            <li>
              <i className="icon-arrRight" />
            </li>
            <li>{t("breadcrumbs.viewCart")}</li>
          </ul>
        </div>
      </div>
      <Checkout />
      <Footer1 />
    </>
  );
}
