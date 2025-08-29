'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useContextElement } from '@/context/Context';
import { products41 } from '@/data/products';
import apiClient from '@/services/apiClient';
import { useTranslations } from 'next-intl';

export default function CartModal() {
  const {
    cartProducts,
    setCartProducts,
    totalPrice,
    addProductToCart,
    isAddedToCartProducts,
  } = useContextElement();
  const [loadingRemove, setLoadingRemove] = useState(false);
  const t = useTranslations('cart');
  const [currentOpenPopup, setCurrentOpenPopup] = useState('');
  const dir = localStorage.getItem('locale') == 'ar' ? 'rtl' : 'ltr';

  const removeItem = async (id) => {
    try {
      const { data } = await apiClient.delete(`/cart/remove-item/${id}`);
      if (data.success) {
        setCartProducts((pre) => [...pre.filter((elm) => elm.id != id)]);
        try {
          const { data } = await apiClient.get('/cart');
          if (data.success) {
            setCart(data.data);
          }
        } catch (error) {
        } finally {
          setLoadingRemove(false);
        }
      }
    } catch (error) {
      console.error('Error remove item:', error);
      toast.error(error?.response?.data.message || error?.data.message);
    }
  };
  return (
    <div
      dir={dir}
      className="modal fullRight fade modal-shopping-cart"
      id="shoppingCart"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          {/* <div className="tf-minicart-recommendations">
            <h6 className="title">{t("youMayAlsoLike")}</h6>
            <div className="wrap-recommendations">
              <div className="list-cart">
                {products41.map((product, index) => (
                  <div className="list-cart-item" key={index}>
                    <div className="image">
                      <Image
                        className="lazyload"
                        data-src={product.imgSrc}
                        alt={product.alt}
                        src={product.imgSrc}
                        width={600}
                        height={800}
                      />
                    </div>
                    <div className="content">
                      <div className="name">
                        <Link
                          className="link text-line-clamp-1"
                          href="/product-detail"
                        >
                          {product.title}
                        </Link>
                      </div>
                      <div className="cart-item-bot">
                        <div className="text-button price">
                          ${product.price.toFixed(2)}
                        </div>
                        <a
                          className="link text-button"
                          onClick={() => addProductToCart(product.id, 1, false)}
                        >
                          {isAddedToCartProducts(product.id)
                            ? t("alreadyAdded")
                            : t("addToCart")}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div> */}
          <div className="d-flex flex-column flex-grow-1 h-100">
            <div className="header">
              <h5 className="title">{t('shoppingCart')}</h5>
              <span
                className="icon-close icon-close-popup"
                data-bs-dismiss="modal"
              />
            </div>
            <div className="wrap">
              <div className="tf-mini-cart-threshold">
                <div className="tf-progress-bar">
                  <div
                    className="value"
                    style={{ width: '0%' }}
                    data-progress={75}
                  >
                    <i className="icon icon-shipping" />
                  </div>
                </div>
                {/* <div className="text-caption-1">{t("freeShippingMessage")}</div> */}
              </div>
              <div className="tf-mini-cart-wrap">
                <div className="tf-mini-cart-main">
                  <div className="tf-mini-cart-sroll">
                    {cartProducts.length ? (
                      <div className="tf-mini-cart-items">
                        {cartProducts.map((product, i) => (
                          <div
                            key={i}
                            className="tf-mini-cart-item file-delete"
                          >
                            <div className="tf-mini-cart-image">
                              <Image
                                className="lazyload"
                                alt=""
                                src={product.imgSrc}
                                width={600}
                                height={800}
                              />
                            </div>
                            <div className="tf-mini-cart-info flex-grow-1">
                              <div className="mb_12 d-flex align-items-center justify-content-between flex-wrap gap-12">
                                <div className="text-title">
                                  <Link
                                    href={`/product-detail/${product.slug}`}
                                    className="link text-line-clamp-1"
                                  >
                                    {product.title}
                                  </Link>
                                </div>
                                <div
                                  className="text-button tf-btn-remove remove"
                                  onClick={() => removeItem(product.id)}
                                >
                                  {loadingRemove ? (
                                    <div className="d-flex justify-content-center text-white bg-black w-100 p-1 py-2 rounded-5">
                                      <div
                                        className="spinner-border"
                                        role="status"
                                      >
                                        <span className="visually-hidden">
                                          {t('loading')}
                                        </span>
                                      </div>
                                    </div>
                                  ) : (
                                    t('remove')
                                  )}
                                </div>
                              </div>
                              <div className="d-flex align-items-center justify-content-between flex-wrap gap-12">
                                <div className="text-secondary-2 d-flex gap-1">
                                  {product.options.map((o, i) => (
                                    <p key={i} className="">
                                      {o.option_value}
                                      {i != product.options.length - 1 && ' /'}
                                    </p>
                                  ))}
                                </div>
                                <div className="text-button">
                                  {product.quantity} X AED {product?.price}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4">
                        {t('emptyCart')}{' '}
                        <Link className="btn-line" href="/shop-categories-top">
                          {t('exploreProducts')}
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
                <div className="tf-mini-cart-bottom">
                  {/* <div className="tf-mini-cart-tool">
                    <div
                      className="tf-mini-cart-tool-btn btn-add-note"
                      onClick={() => setCurrentOpenPopup("add-note")}
                    >
                      <svg
                        width={21}
                        height={20}
                        viewBox="0 0 21 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                      </svg>
                      <div className="text-caption-1">{t("note.title")}</div>
                    </div>
                    <div
                      className="tf-mini-cart-tool-btn btn-estimate-shipping"
                      onClick={() => setCurrentOpenPopup("estimate-shipping")}
                    >
                      <svg
                        width={20}
                        height={20}
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                      </svg>
                      <div className="text-caption-1">
                        {t("shipping.title")}
                      </div>
                    </div>
                    <div
                      className="tf-mini-cart-tool-btn btn-add-coupon"
                      onClick={() => setCurrentOpenPopup("add-coupon")}
                    >
                      <svg
                        width={21}
                        height={20}
                        viewBox="0 0 21 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                      </svg>
                      <div className="text-caption-1">{t("coupon.title")}</div>
                    </div>
                  </div> */}
                  <div className="tf-mini-cart-bottom-wrap">
                    <div className="tf-cart-totals-discounts">
                      <h5>{t('subtotal')}</h5>
                      <h5 className="tf-totals-total-value">
                        AED {totalPrice.toFixed(2)}
                      </h5>
                    </div>
                    {/* <div className="tf-cart-checkbox">
                      <div className="tf-checkbox-wrapp">
                        <input
                          className=""
                          type="checkbox"
                          id="CartDrawer-Form_agree"
                          name="agree_checkbox"
                        />
                        <div>
                          <i className="icon-check" />
                        </div>
                      </div>
                      <label htmlFor="CartDrawer-Form_agree">
                        {t.rich("termsAndConditions", {
                          terms: (chunks) => (
                            <Link
                              href={`/term-of-use`}
                              title="Terms of Service"
                            >
                              {chunks}
                            </Link>
                          ),
                        })}
                      </label>
                    </div> */}
                    <div className="tf-mini-cart-view-checkout">
                      <Link
                        href={`/shopping-cart`}
                        className="tf-btn w-100 btn-white radius-4 has-border"
                      >
                        <span className="text">{t('viewCart')}</span>
                      </Link>
                      <Link
                        href={`/checkout`}
                        className="tf-btn w-100 btn-fill radius-4"
                      >
                        <span className="text">{t('checkOut')}</span>
                      </Link>
                    </div>
                    <div className="text-center">
                      <Link
                        className="link text-btn-uppercase"
                        href={`/shop-categories-top`}
                      >
                        {t('continueShopping')}
                      </Link>
                    </div>
                  </div>
                </div>
                {/* Note Popup */}
                {/* <div
                  className={`tf-mini-cart-tool-openable ${
                    currentOpenPopup == "add-note" ? "open" : ""
                  }`}
                >
                  <div className="tf-mini-cart-tool-content">
                    <label
                      htmlFor="Cart-note"
                      className="tf-mini-cart-tool-text"
                    >
                      <span className="icon"></span>
                      <span className="text-title">{t("note.title")}</span>
                    </label>
                    <form
                      className="form-add-note tf-mini-cart-tool-wrap"
                      onSubmit={(e) => e.preventDefault()}
                    >
                      <fieldset className="d-flex">
                        <textarea
                          name="note"
                          id="Cart-note"
                          placeholder={t("note.placeholder")}
                          defaultValue={""}
                        />
                      </fieldset>
                      <div className="tf-cart-tool-btns">
                        <button type="submit" className="btn-style-2 w-100">
                          <span className="text text-btn-uppercase">
                            {t("note.save")}
                          </span>
                        </button>
                        <div
                          className="text-center w-100 text-btn-uppercase tf-mini-cart-tool-close"
                          onClick={() => setCurrentOpenPopup("")}
                        >
                          {t("note.cancel")}
                        </div>
                      </div>
                    </form>
                  </div>
                </div> */}
                {/* Shipping Popup */}
                {/* <div
                  className={`tf-mini-cart-tool-openable ${
                    currentOpenPopup == "estimate-shipping" ? "open" : ""
                  } `}
                >
                  <div className="tf-mini-cart-tool-content">
                    <label className="tf-mini-cart-tool-text">
                      <span className="icon"></span>
                      <span className="text-title">{t("shipping.title")}</span>
                    </label>
                    <form
                      className="form-estimate-shipping tf-mini-cart-tool-wrap"
                      onSubmit={(e) => e.preventDefault()}
                    >
                      <div className="mb_12">
                        <div className="text-caption-1 text-secondary mb_8">
                          {t("shipping.country")}
                        </div>
                        <div className="tf-select">
                          <select className="">
                            <option>United States</option>
                            <option>China</option>
                          </select>
                        </div>
                      </div>
                      <div className="mb_12">
                        <div className="text-caption-1 text-secondary mb_8">
                          {t("shipping.state")}
                        </div>
                        <div className="tf-select">
                          <select
                            className="text-title"
                            name="address[country]"
                            data-default=""
                          >
                          </select>
                        </div>
                      </div>
                      <fieldset className="">
                        <div className="text-caption-1 text-secondary mb_8">
                          {t("shipping.postalCode")}
                        </div>
                        <input
                          className=""
                          type="text"
                          placeholder={100000}
                          name="text"
                          tabIndex={2}
                          defaultValue=""
                          aria-required="true"
                          required
                        />
                      </fieldset>
                      <div className="tf-cart-tool-btns">
                        <button type="submit" className="btn-style-2 w-100">
                          <span className="text text-btn-uppercase">
                            {t("shipping.calculate")}
                          </span>
                        </button>
                        <div
                          className="text-center w-100 text-btn-uppercase tf-mini-cart-tool-close"
                          onClick={() => setCurrentOpenPopup("")}
                        >
                          {t("note.cancel")}
                        </div>
                      </div>
                    </form>
                  </div>
                </div> */}
                {/* Coupon Popup */}
                {/* <div
                  className={`tf-mini-cart-tool-openable ${
                    currentOpenPopup == "add-coupon" ? "open" : ""
                  } `}
                >
                  <div className="tf-mini-cart-tool-content">
                    <label className="tf-mini-cart-tool-text">
                      <span className="icon"></span>
                      <span className="text-title">{t("coupon.title")}</span>
                    </label>
                    <form
                      className="form-add-coupon tf-mini-cart-tool-wrap"
                      onSubmit={(e) => e.preventDefault()}
                    >
                      <fieldset className="">
                        <div className="text-caption-1 text-secondary mb_8">
                          {t("coupon.placeholder")}
                        </div>
                        <input
                          className=""
                          type="text"
                          placeholder={t("coupon.placeholder")}
                          name="text"
                          tabIndex={2}
                          defaultValue=""
                          aria-required="true"
                          required
                        />
                      </fieldset>
                      <div className="tf-cart-tool-btns">
                        <button type="submit" className="btn-style-2 w-100">
                          <span className="text text-btn-uppercase">
                            {t("coupon.save")}
                          </span>
                        </button>
                        <div
                          className="text-center w-100 text-btn-uppercase tf-mini-cart-tool-close"
                          onClick={() => setCurrentOpenPopup("")}
                        >
                          {t("note.cancel")}
                        </div>
                      </div>
                    </form>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
