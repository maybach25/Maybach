import Link from "next/link";
import RegisterForm from "./RegisterForm";
import { useTranslations } from "next-intl";

export default function Register() {
  const t = useTranslations("register");

  return (
    <section className="flat-spacing">
      <div className="container">
        <div className="login-wrap">
          <div className="left">
            <div className="heading">
              <h4>{t("title")}</h4>
            </div>
            <RegisterForm />
          </div>
          <div className="right">
            <h4 className="mb_8">{t("alreadyHaveAccount")}</h4>
            <p className="text-secondary">{t("welcomeBack")}</p>
            <Link href={`/login`} className="tf-btn btn-fill">
              <span className="text text-button">{t("loginButton")}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
