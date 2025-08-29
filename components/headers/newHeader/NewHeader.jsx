import React from "react";
import Nav from "../Nav";
import CategoryList from "../CategoryList";
import Image from "next/image";
import Link from "next/link";
import CurrencySelect from "../../common/CurrencySelect";
import LanguageSelect from "../../common/LanguageSelect";
import CartLength from "../../common/CartLength";
import NavAccount from "./NavAccount";
import { cookies } from "next/headers";
export default async function NewHeader() {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get("NEXT_LOCALE")?.value;
  const dir = cookieLocale == "ar" ? "rtl" : "ltr";
  return (
    <header
      dir={dir}
      id="header"
      className="header-default bg-shadow nav-white header-style-7 margin-mince-100"
    >
      <div className="main-header">
        <div className="container">
          <div className="row wrapper-header align-items-center d-xl-none pt-0">
            <div className="col-md-4 col-3 d-xl-none">
              <a
                href="#mobileMenu"
                className="mobile-menu"
                data-bs-toggle="offcanvas"
                aria-controls="mobileMenu"
              >
                <i className="icon icon-categories" />
              </a>
            </div>
            <div className="col-xl-2 col-md-4 col-6 text-center">
              <Link
                style={{ height: "66px" }}
                href={`/`}
                className="logo-header mt-2 pt-2"
              >
                <Image
                  style={{ display: "block", maxHeight: "100%", width: "auto" }}
                  alt="logo"
                  src="/images/logo/white_large_logo.png"
                  width={144}
                  height={25}
                />
              </Link>
            </div>
            <div className="col-xl-5 col-md-4 col-3">
              <ul className="nav-icon d-flex justify-content-end align-items-center">
                <li className="nav-search">
                  <a
                    href="#search"
                    data-bs-toggle="modal"
                    className="nav-icon-item"
                  >
                    <span className="icon icon-search2" />
                  </a>
                </li>
                <NavAccount />
                <li className="">
                  <Link href={`/wish-list`} className="nav-icon-item">
                    <span className="icon icon-heart" />
                  </Link>
                </li>
                <li className="nav-cart">
                  <a
                    href="#shoppingCart"
                    data-bs-toggle="modal"
                    className="nav-icon-item"
                  >
                    <span className="icon icon-ShoppingBagOpen" />
                    <span className="count-box">
                      <CartLength />
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="header-bottom style-2 d-none d-xl-block">
        <div className="container">
          <div className="row wrapper-header align-items-center">
            <div className="col-xl-3">
              <Link
                style={{ height: "60px" }}
                href={`/`}
                className="logo-header pt-1"
              >
                <Image
                  style={{ display: "block", maxHeight: "100%", width: "auto" }}
                  alt="logo"
                  src="/images/logo/white_large_logo.png"
                  width={144}
                  height={25}
                />
              </Link>
            </div>
            <div className="col-xl-6">
              <nav className="box-navigation text-center">
                <ul className="box-nav-ul d-flex align-items-center justify-content-center">
                  <Nav />
                </ul>
              </nav>
            </div>
            <div className="col-xl-3">
              <ul className="nav-icon d-flex justify-content-end align-items-center">
                <div className="tf-languages">
                  <LanguageSelect
                    topStart
                    parentClassName="image-select center style-default type-languages"
                  />
                </div>
                <li className="nav-search">
                  <a
                    href="#search"
                    data-bs-toggle="modal"
                    className="nav-icon-item"
                  >
                    <span className="icon icon-search2" />
                  </a>
                </li>
                <NavAccount />
                <li className="nav-wishlist">
                  <Link href={`/wish-list`} className="nav-icon-item">
                    <span className="icon icon-heart" />
                  </Link>
                </li>
                <li className="nav-cart">
                  <a
                    href="#shoppingCart"
                    data-bs-toggle="modal"
                    className="nav-icon-item"
                  >
                    <span className="icon icon-ShoppingBagOpen" />
                    <span className="count-box">
                      <CartLength />
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
