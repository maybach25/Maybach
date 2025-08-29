import Link from "next/link";
import NewHeader from "../headers/newHeader/NewHeader";
import Footer1 from "../footers/Footer1";
import { getTranslations } from "next-intl/server";

export default async function PaymentFailed() {
  const t = await getTranslations("checkout.paymentFailed");

  return (
    <>
      <NewHeader />
      <div
        style={{ marginTop: 180, height: "75vh" }}
        className="container pb-5"
      >
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <div className="mb-4">
              <svg
                style={{ fontSize: 70 }}
                className="text-danger"
                stroke="currentColor"
                fill="currentColor"
                stroke-width="0"
                viewBox="0 0 512 512"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm121.6 313.1c4.7 4.7 4.7 12.3 0 17L338 377.6c-4.7 4.7-12.3 4.7-17 0L256 312l-65.1 65.6c-4.7 4.7-12.3 4.7-17 0L134.4 338c-4.7-4.7-4.7-12.3 0-17l65.6-65-65.6-65.1c-4.7-4.7-4.7-12.3 0-17l39.6-39.6c4.7-4.7 12.3-4.7 17 0l65 65.7 65.1-65.6c4.7-4.7 12.3-4.7 17 0l39.6 39.6c4.7 4.7 4.7 12.3 0 17L312 256l65.6 65.1z"></path>
              </svg>
            </div>
            <h1 className="mb-3">{t("title")}</h1>
            <p className="lead mb-4">{t("message")}</p>
            <div className="d-flex justify-content-center gap-3">
              <Link href="/checkout" className="tf-btn btn-white radius-4 has-border">
                <span className="text"> {t("tryAgain")}</span>
              </Link>
              <Link href="/contact" className="tf-btn btn-file radius-4">
                <span className="text"> {t("contactSupport")}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer1 />
    </>
  );
}
