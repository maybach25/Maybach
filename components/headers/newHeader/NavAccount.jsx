"use client";
import { useEffect, useState } from "react";
import Avatar from "@/components/avatar";
import Link from "next/link";
import { useTranslations } from "next-intl";

function NavAccount() {
  const t = useTranslations("nav.navAccount");
  const [user, setUser] = useState(null);
  const isRTL = localStorage.getItem("isRtl")
    ? JSON.parse(localStorage.getItem("isRtl"))
    : false;
  useEffect(() => {
    const userData = localStorage.getItem("user");    
    if (userData) {
      setUser(userData != undefined ? JSON.parse(userData) : undefined);
    }
  }, []);

  return (
    <li className="nav-account" dir={isRTL ? "rtl" : "ltr"}>
      {user?.id ? (
        <Link href="/my-account" className="nav-icon-item">
          <Avatar size="md" alt={user.name} />
        </Link>
      ) : (
        <>
          <a href="#" className="nav-icon-item">
            <span className="icon icon-user" />
          </a>
          <div className="dropdown-account dropdown-login">
            <div className="sub-top">
              <Link href={`/login`} className="tf-btn btn-reset text-center">
                {t("login")}
              </Link>
              <Link href={`/register`} className="text-center text-secondary-2">
                {t("registerPrompt")}
              </Link>
            </div>
            {/* <div className="sub-bot">
              <span className="body-text-">{t("support")}</span>
            </div> */}
          </div>
        </>
      )}
    </li>
  );
}

export default NavAccount;
