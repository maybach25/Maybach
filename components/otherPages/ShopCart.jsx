'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import CountdownTimer from '../common/Countdown';
import { useContextElement } from '@/context/Context';
import apiClient from '@/services/apiClient';
import { toast } from 'react-toastify';
import { useTranslations } from 'next-intl';

const discounts = [
  {
    discount: '10% OFF',
    details: 'For all orders from 200$',
    code: 'Mo234231',
  },
  {
    discount: '10% OFF',
    details: 'For all orders from 200$',
    code: 'Mo234231',
  },
  {
    discount: '10% OFF',
    details: 'For all orders from 200$',
    code: 'Mo234231',
  },
];
const shippingOptions = [
  {
    id: 'free',
    label: 'Free Shipping',
    price: 0.0,
  },
  {
    id: 'local',
    label: 'Local:',
    price: 35.0,
  },
  {
    id: 'rate',
    label: 'Flat Rate:',
    price: 35.0,
  },
];

export default function ShopCart() {
  const [activeDiscountIndex, setActiveDiscountIndex] = useState(1);
  const [selectedOption, setSelectedOption] = useState(shippingOptions[0]);
  const { cartProducts, setCartProducts } = useContextElement();
  const [cart, setCart] = useState({});
  const [loading, setLoading] = useState();
  const [loadingRemove, setLoadingRemove] = useState(false);
  const [loadingChangeQuantity, setLoadingChangeQuantity] = useState(false);
  const t = useTranslations('cart');
  const [cpnCd, setCpnCd] = useState('');

  const onAppcpnCd = async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.post(
        '/cart/add-coupon-discount-condition',
        { code: cpnCd },
      );
      if (data.success) {
        toast.success(data.message);
        fetchProductsInCart();
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
      toast.error(error?.response?.data.message || error?.data.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchProductsInCart = async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.get('/cart');
      if (data.success) {
        setCart(data.data);
        const transformedProducts = transformProductData(data.data.items);
        setCartProducts(transformedProducts);
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
      toast.error(error?.response?.data.message || error?.data.message);
    } finally {
      setLoading(false);
    }
  };

  const setQuantity = async (id, product_id, quantity, size) => {
    if (quantity >= 1) {
      const item = cartProducts.filter((elm) => elm.id == id)[0];
      const items = [...cartProducts];
      const itemIndex = items.indexOf(item);
      item.quantity = quantity;
      items[itemIndex] = item;
      setCartProducts(items);
    }

    setLoadingChangeQuantity(true);
    try {
      const { data } = await apiClient.post('/cart/save', {
        product_id,
        quantity,
        size,
      });
      if (data.success) {
        const { data } = await apiClient.get('/cart');
        if (data.success) {
          setCart(data.data);
          const transformedProducts = transformProductData(data.data.items);
          setCartProducts(transformedProducts);
          setLoadingChangeQuantity(false);
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Error change quantity:', error);
      toast.error(error?.response?.data.message || error?.data.message);
    } finally {
      setLoadingChangeQuantity(false);
    }
  };

  const removeItem = async (id) => {
    setLoadingRemove(true);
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

  const transformProductData = (apiProducts) => {
    return apiProducts.map((product) => ({
      id: product.id,
      slug: product.slug,
      product_id: product.product_id,
      title: product.name,
      price: product.price,
      imgSrc: product.image,
      quantity: product.quantity,
      options: product.options,
    }));
  };

  useEffect(() => {
    fetchProductsInCart();
  }, []);

  return (
    <>
      {loading ? (
        <div className="position-fixed z-5 top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center bg-white">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <section className="flat-spacing">
          <div className="container">
            <div className="row">
              <div className="col-xl-8">
                <div className="tf-cart-sold">
                  {/* <div className="notification-sold bg-surface">
                    <Image
                      className="icon"
                      alt="img"
                      src="/images/logo/icon-fire.png"
                      width={48}
                      height={49}
                    />
                    <div className="count-text">
                      {t("cartExpire")}
                      <div
                        className="js-countdown time-count"
                        data-timer={600}
                        data-labels=":,:,:,"
                      >
                        <CountdownTimer
                          style={4}
                          targetDate={
                            new Date(new Date().getTime() - 30 * 60000)
                          }
                        />
                      </div>
                      {t("minutesLeft")}
                    </div>
                  </div> */}
                  {/* <div className="notification-progress">
                    <div className="text">
                      {t.rich("freeShippingProgress", {
                        amount: (
                          <span className="fw-semibold text-primary">
                            $70.00
                          </span>
                        ),
                        target: (
                          <span className="fw-semibold">
                            {t("freeShipping")}
                          </span>
                        ),
                      })}
                    </div>
                    <div className="progress-cart">
                      <div
                        className="value"
                        style={{ width: "0%" }}
                        data-progress={50}
                      >
                        <span className="round" />
                      </div>
                    </div>
                  </div> */}
                </div>
                {cartProducts?.length ? (
                  <form onSubmit={(e) => e.preventDefault()}>
                    <table className="tf-table-page-cart">
                      <thead>
                        <tr>
                          <th>{t('tableHeaders.products')}</th>
                          <th>{t('tableHeaders.price')}</th>
                          <th>{t('tableHeaders.quantity')}</th>
                          <th>{t('tableHeaders.total')}</th>
                          <th />
                        </tr>
                      </thead>
                      <tbody>
                        {loadingRemove ? (
                          <tr className="w-100 h-40px d-flex align-items-center justify-content-center bg-white">
                            <div className="spinner-border" role="status">
                              <span className="visually-hidden">
                                Loading...
                              </span>
                            </div>
                          </tr>
                        ) : (
                          cartProducts?.map((elm, i) => (
                            <tr key={i} className="tf-cart-item file-delete">
                              <td className="tf-cart-item_product">
                                <Link
                                  href={`/product-detail/${elm.slug}`}
                                  className="img-box"
                                >
                                  <Image
                                    alt="product"
                                    src={elm.imgSrc}
                                    width={600}
                                    height={800}
                                  />
                                </Link>
                                <div className="cart-info">
                                  <Link
                                    href={`/product-detail/${elm.slug}`}
                                    className="cart-title link"
                                  >
                                    {elm.title}
                                  </Link>
                                  <div className="variant-box">
                                    {elm.options.map((o, i) => (
                                      <p key={i} className="text-muted">
                                        {o.option_value}
                                      </p>
                                    ))}
                                  </div>
                                </div>
                              </td>
                              <td
                                data-cart-title={t('tableHeaders.price')}
                                className="tf-cart-item_price text-center"
                              >
                                <div className="cart-price text-button price-on-sale">
                                  AED {elm.price}
                                </div>
                              </td>
                              <td
                                data-cart-title={t('tableHeaders.quantity')}
                                className="tf-cart-item_quantity"
                              >
                                <div className="wg-quantity mx-md-auto">
                                  <span
                                    className="btn-quantity btn-decrease"
                                    onClick={() =>
                                      setQuantity(
                                        elm.id,
                                        elm.product_id,
                                        elm.quantity - 1,
                                        elm.options.filter(
                                          (o) => o.is_color == 0,
                                        )[0].option_value_id,
                                      )
                                    }
                                  >
                                    -
                                  </span>
                                  <input
                                    type="text"
                                    className="quantity-product"
                                    name="number"
                                    value={elm.quantity}
                                    readOnly
                                  />
                                  <span
                                    className="btn-quantity btn-increase"
                                    onClick={() =>
                                      setQuantity(
                                        elm.id,
                                        elm.product_id,
                                        elm.quantity + 1,
                                        elm.options.filter(
                                          (o) => o.is_color == 0,
                                        )[0].option_value_id,
                                      )
                                    }
                                  >
                                    +
                                  </span>
                                </div>
                              </td>
                              <td
                                data-cart-title={t('tableHeaders.total')}
                                className="tf-cart-item_total text-center"
                              >
                                <div className="cart-total text-button total-price">
                                  AED {elm.price * elm.quantity}
                                </div>
                              </td>
                              <td
                                data-cart-title="Remove"
                                className="remove-cart"
                                onClick={() => removeItem(elm.id)}
                              >
                                <span className="remove icon icon-close" />
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                    <div className="ip-discount-code">
                      <input
                        type="text"
                        placeholder={t('discountPlaceholder')}
                        onChange={(e) => setCpnCd(e.target.value)}
                      />
                      <button onClick={onAppcpnCd} className="tf-btn">
                        <span className="text">{t('applyCode')}</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div>
                    {t('emptyCart')}{' '}
                    <Link className="btn-line" href="/shop-categories-top">
                      {t('orderSummary.continueShopping')}
                    </Link>
                  </div>
                )}
              </div>
              <div className="col-xl-4">
                <div className="fl-sidebar-cart h-100 d-flex align-items-center">
                  {loadingRemove ? (
                    <div className="position-fixed z-5 top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center bg-white">
                      <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </div>
                  ) : cartProducts?.length ? (
                    loadingChangeQuantity ? (
                      <div className="w-100 h-100 d-flex align-items-center justify-content-center bg-white">
                        <div className="spinner-border" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                      </div>
                    ) : (
                      <div className="box-order bg-surface w-100">
                        <h5 className="title">{t('orderSummary.title')}</h5>
                        <div className="subtotal text-button d-flex justify-content-between align-items-center">
                          <span>{t('orderSummary.subtotal')}</span>
                          <span className="total">AED {cart.subTotal}</span>
                        </div>
                        {cart?.conditions?.map((c, i) => (
                          <div
                            key={i}
                            className="subtotal text-button d-flex justify-content-between align-items-center "
                          >
                            <span>{t(c.name)}</span>
                            <span className="total">AED {c.value}</span>
                          </div>
                        ))}
                        <h5 className="total-order d-flex justify-content-between align-items-center">
                          <span>{t('orderSummary.total')}</span>
                          <span className="total">AED {cart.total}</span>
                        </h5>
                        <div className="box-progress-checkout">
                          <Link href={`/checkout`} className="tf-btn btn-reset">
                            {t('orderSummary.checkout')}
                          </Link>

                          <Link
                            href={`/shop-categories-top`}
                            className="text-button text-center"
                          >
                            {t('orderSummary.continueShopping')}
                          </Link>
                        </div>
                      </div>
                    )
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
