import Link from "next/link";
import LoginForm from "./LoginForm";
import { getTranslations } from "next-intl/server";

export default async function Login() {
  const t = await getTranslations("login.form");

  return (
    <section className="flat-spacing">
      <div className="container">
        <div className="login-wrap">
          <div className="left">
            <div className="heading">
              <h4>{t("title")}</h4>
            </div>
            <LoginForm />
          </div>
          <div className="right">
            <h4 className="mb_8">{t("newCustomer")}</h4>
            <p className="text-secondary">{t("description")}</p>
            <Link href={`/register`} className="tf-btn btn-fill">
              <span className="text text-button">{t("registerButton")}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
