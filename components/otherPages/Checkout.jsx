'use client';

import apiClient from '@/services/apiClient';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useTranslations } from 'next-intl';
import GuestInfoForm from './GuestInfoForm';
import { useRouter } from 'next/navigation';
import { useContextElement } from '@/context/Context';

function CheckoutComponent() {
  const t = useTranslations('checkout');
  const { setCartProducts } = useContextElement();
  const [cartProducts_, setCartProducts_] = useState([]);
  const [cart, setCart] = useState({});
  const [loadingCart, setLoadingCart] = useState();
  const [user, setUser] = useState(null);
  const [pymtMethods, setPymtMethods] = useState([]);
  const [loadingPymtMethds, setLoadingPymtMethds] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [loadingAddresses, setLoadingAddresses] = useState(false);
  const [selectedAddress, setSelectedAddresss] = useState(null);
  const [loadingPayment, setLoadingPayment] = useState(false);
  const [infoForm, setInfoForm] = useState({});
  const [formValid, setFormValid] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const u = localStorage.getItem('user');
      if (u) setUser(JSON.parse(u));
    }
  }, []);

  const transformProductData = (apiProducts) => {
    return apiProducts.map((product) => ({
      id: product.id,
      product_id: product.attributes.product.id,
      title: product.name,
      price: product.price,
      imgSrc: product.attributes.image,
      quantity: product.quantity,
      color: product.attributes.options.filter((o) => o.is_color == true),
      size: product.attributes.options.filter((o) => o.is_color == false),
    }));
  };

  const fetchProductsInCart = async () => {
    setLoadingCart(true);
    try {
      const { data } = await apiClient.get('/cart');
      if (data.success) {
        setCart(data.data);
        const transformedProducts = transformProductData(data.data.items);
        setCartProducts_(transformedProducts);
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
      toast.error(error.response?.data.message || error?.data.message);
    } finally {
      setLoadingCart(false);
    }
  };

  useEffect(() => {
    const fetchPymtMethods = async () => {
      setLoadingPymtMethds(true);
      try {
        const { data } = await apiClient.get(`/payment_gateways`);
        if (data.success) {
          // Add cash on delivery as first payment method
          const methods = [
            {
              id: 'cash_on_delivery',
              name: 'Cash on Delivery',
              description: t('paymentMethods.cash.description'),
              status: true,
              image: null,
            },
            ...data.data,
          ];
          setPymtMethods(methods);
          setSelectedMethod(methods[0] || null);
        }
      } catch (error) {
        console.error('Error fetching payment methods:', error);
        toast.error(error.response?.data.message || error?.data.message);
      } finally {
        setLoadingPymtMethds(false);
      }
    };

    const fetchAddresses = async () => {
      setLoadingAddresses(true);
      try {
        const { data } = await apiClient.get('/addresses');
        if (data.success) {
          setAddresses(data.data);
          // setSelectedAddresss(data.data[0]?.id || null);
        }
      } catch (error) {
        console.error('Error fetching addresses:', error);
        toast.error(error.response?.data.message || error?.data.message);
      } finally {
        setLoadingAddresses(false);
      }
    };

    fetchProductsInCart();
    fetchPymtMethods();
    user?.email && fetchAddresses();
  }, [t, user?.email]);

  useEffect(() => {
    if (!user?.email) {
      const requiredFields = [
        'name',
        'phone',
        'country_id',
        'state_id',
        'city_id',
        'street',
      ];
      const isValid = requiredFields.every((field) => {
        const value = infoForm[field];
        return value && value.toString().trim() !== '';
      });
      setFormValid(isValid);
    } else {
      setFormValid(true);
    }
  }, [infoForm, user]);

  const onSelectAddress = async (adr) => {
    setSelectedAddresss(adr.id);
    const adrs = {
      address_id: adr.id,
    };
    setLoadingCart(true);
    try {
      const { data } = await apiClient.post(
        'cart/add-delivery-fees-condition',
        adrs,
      );
      if (data.success) {
        fetchProductsInCart();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingCart(false);
    }
  };

  const handleSubmit = async (e) => {
    console.log(selectedMethod);

    e.preventDefault();

    if (!formValid) {
      toast.error(t('validation.fillRequiredFields'));
      return;
    }

    setLoadingPayment(true);

    try {
      let formState;
      if (user?.email) {
        formState = {
          payment_method: selectedMethod.id === 'cash_on_delivery' ? 2 : 1,
          payment_channel:
            selectedMethod.id === 'cash_on_delivery'
              ? 'cash'
              : selectedMethod.name,
          address_id: selectedAddress,
        };
      } else {
        formState = {
          ...infoForm,
          payment_method: selectedMethod.id === 'cash_on_delivery' ? 2 : 1,
          payment_channel:
            selectedMethod.id === 'cash_on_delivery'
              ? 'cash'
              : selectedMethod.name,
        };
      }

      const { data } = await apiClient.post(`/orders/make`, formState);
      if (data.success) {
        toast.success(data.message);
        localStorage.removeItem('cartToken');
        localStorage.removeItem('cartList');
        setCartProducts([]);
        data.data.url
          ? router.push(data.data.url)
          : router.push(`/payment-response/${data.data.reference_no}/success`);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Error in payment', error);
      toast.error(error.response?.data.message || error?.data.message);
    } finally {
      setLoadingPayment(false);
    }
  };

  return (
    <section>
      <div className="container">
        <div className="row">
          <div className="col-xl-6">
            {user?.email ? (
              <div className="flat-spacing tf-page-checkout">
                <div className="wrap">
                  <form className="form-payment" onSubmit={handleSubmit}>
                    <h5 className="title">{t('paymentOptions')}</h5>
                    <div className="payment-box" id="payment-box">
                      {loadingPymtMethds ? (
                        <div className="w-100 h-40px d-flex align-items-center justify-content-center bg-white">
                          <div className="spinner-border" role="status">
                            <span className="visually-hidden">
                              {t('loading')}
                            </span>
                          </div>
                        </div>
                      ) : (
                        pymtMethods?.map((m) =>
                          m.status ? (
                            <div
                              key={m.id}
                              className={`payment-item ${m.name
                                .toLowerCase()
                                .replace(/\s+/g, '-')}-item ${
                                selectedMethod.id === m.id ? 'active' : ''
                              }`}
                            >
                              <label
                                htmlFor={`${m.id}-method`}
                                className={`payment-header ${
                                  selectedMethod.id !== m.id ? 'collapsed' : ''
                                }`}
                                data-bs-toggle="collapse"
                                data-bs-target={`#${m.id}-payment`}
                                aria-controls={`${m.id}-payment`}
                              >
                                <input
                                  type="radio"
                                  name="payment-method"
                                  className="tf-check-rounded"
                                  id={`${m.id}-method`}
                                  checked={selectedMethod.id === m.id}
                                  onChange={() => setSelectedMethod(m)}
                                />
                                <span
                                  className={`text-title ${m.name
                                    .toLowerCase()
                                    .replace(/\s+/g, '-')}-pay-title`}
                                >
                                  {m?.image && (
                                    <Image
                                      alt={m.name}
                                      src={m.image}
                                      width={20}
                                      height={20}
                                    />
                                  )}
                                  {m.name}
                                </span>
                              </label>
                              <div
                                id={`${m.id}-payment`}
                                className={`collapse ${
                                  selectedMethod.id === m.id ? 'show' : ''
                                }`}
                                data-bs-parent="#payment-box"
                              >
                                <div className="payment-body">
                                  <p className="text-secondary">
                                    {m.description}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ) : null,
                        )
                      )}
                    </div>
                    <div className="payment-box mt-5">
                      <h5 className="title">{t('addresses')}</h5>
                      {loadingAddresses ? (
                        <div className="w-100 h-40px d-flex align-items-center justify-content-center bg-white">
                          <div className="spinner-border" role="status">
                            <span className="visually-hidden">
                              {t('loading')}
                            </span>
                          </div>
                        </div>
                      ) : (
                        addresses?.map((adr) => (
                          <div
                            key={adr.id}
                            className={`payment-item ${adr.name}-item ${
                              selectedAddress === adr.id ? 'active' : ''
                            }`}
                          >
                            <label
                              htmlFor={`${adr.name}-method`}
                              className={`payment-header ${
                                selectedAddress !== adr.id ? 'collapsed' : ''
                              }`}
                              data-bs-toggle="collapse"
                              data-bs-target={`#${adr.address}-payment`}
                              aria-controls={`${adr.address}-payment`}
                              onClick={() => onSelectAddress(adr)}
                            >
                              <input
                                type="radio"
                                name="address"
                                className="tf-check-rounded"
                                id={`${adr.address}-method`}
                                checked={selectedAddress === adr.id}
                                onChange={() => onSelectAddress(adr)}
                              />
                              <span
                                className={`text-title ${adr.address}-pay-title`}
                              >
                                {adr.address}
                              </span>
                            </label>
                            <div
                              id={`${adr.address}-payment`}
                              className={`collapse ${
                                selectedAddress === adr.id ? 'show' : ''
                              }`}
                              data-bs-parent="#payment-box"
                            >
                              <div className="p-1 ps-5">
                                <p className="text-secondary">
                                  <strong>{t('addressFields.city')}:</strong>{' '}
                                  {adr.city.name}
                                </p>
                                <p className="text-secondary">
                                  <strong>{t('addressFields.phone')}:</strong>{' '}
                                  {adr.phone}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {loadingPayment ? (
                      <div className="w-100 h-40px d-flex align-items-center justify-content-center bg-white mt-3">
                        <div className="spinner-border" role="status">
                          <span className="visually-hidden">
                            {t('loading')}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <button
                        disabled={loadingPayment || !formValid}
                        className={`tf-btn btn-reset ${
                          (loadingPayment || !formValid) &&
                          'disabled bg-dark opacity-25'
                        }`}
                        type="submit"
                      >
                        {t('paymentButton')}
                      </button>
                    )}
                  </form>
                </div>
              </div>
            ) : (
              <div className="flat-spacing tf-page-checkout">
                <div className="wrap">
                  <div className="title-login">
                    <p>{t('loginPrompt')}</p>{' '}
                    <Link href={`/login`} className="text-button">
                      {t('loginLink')}
                    </Link>
                  </div>
                </div>
                <div className="wrap">
                  <GuestInfoForm setInfoForm={setInfoForm} />
                </div>
                <div className="wrap">
                  <h5 className="title">{t('paymentOptions')}</h5>
                  <form className="form-payment" onSubmit={handleSubmit}>
                    <div className="payment-box" id="payment-box">
                      {loadingPymtMethds ? (
                        <div className="w-100 h-40px d-flex align-items-center justify-content-center bg-white">
                          <div className="spinner-border" role="status">
                            <span className="visually-hidden">
                              {t('loading')}
                            </span>
                          </div>
                        </div>
                      ) : (
                        pymtMethods?.map((m) =>
                          m.status ? (
                            <div
                              key={m.id}
                              className={`payment-item ${m.name
                                .toLowerCase()
                                .replace(/\s+/g, '-')}-item ${
                                selectedMethod.id === m.id ? 'active' : ''
                              }`}
                            >
                              <label
                                htmlFor={`${m.id}-method`}
                                className={`payment-header ${
                                  selectedMethod.id !== m.id ? 'collapsed' : ''
                                }`}
                                data-bs-toggle="collapse"
                                data-bs-target={`#${m.id}-payment`}
                                aria-controls={`${m.id}-payment`}
                              >
                                <input
                                  type="radio"
                                  name="payment-method"
                                  className="tf-check-rounded"
                                  id={`${m.id}-method`}
                                  checked={selectedMethod.id === m.id}
                                  onChange={() => setSelectedMethod(m)}
                                />
                                <span
                                  className={`text-title ${m.name
                                    .toLowerCase()
                                    .replace(/\s+/g, '-')}-pay-title`}
                                >
                                  {m?.image && (
                                    <Image
                                      alt={m.name}
                                      src={m.image}
                                      width={20}
                                      height={20}
                                    />
                                  )}
                                  {m.name}
                                </span>
                              </label>
                              <div
                                id={`${m.id}-payment`}
                                className={`collapse ${
                                  selectedMethod.id === m.id ? 'show' : ''
                                }`}
                                data-bs-parent="#payment-box"
                              >
                                <div className="payment-body">
                                  <p className="text-secondary">
                                    {m.description}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ) : null,
                        )
                      )}
                    </div>
                    {loadingPayment ? (
                      <div className="w-100 h-40px d-flex align-items-center justify-content-center bg-white mt-3">
                        <div className="spinner-border" role="status">
                          <span className="visually-hidden">
                            {t('loading')}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <button
                        disabled={loadingPayment || !formValid}
                        className={`tf-btn btn-reset ${
                          (loadingPayment || !formValid) &&
                          'disabled bg-dark opacity-25'
                        }`}
                        type="submit"
                      >
                        {t('paymentButton')}
                      </button>
                    )}
                  </form>
                </div>
              </div>
            )}
          </div>
          <div className="col-xl-1">
            <div className="line-separation" />
          </div>
          <div className="col-xl-5">
            {loadingCart ? (
              <div className="w-100 h-40px d-flex align-items-center justify-content-center bg-white mt-5 pt-5">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">{t('loading')}</span>
                </div>
              </div>
            ) : (
              <div className="flat-spacing flat-sidebar-checkout">
                <div className="sidebar-checkout-content">
                  <h5 className="title">{t('shoppingCart')}</h5>
                  <div className="list-product borde-0">
                    {cartProducts_.map((elm, i) => (
                      <div key={i} className="item-product">
                        <Link
                          href={`/product-detail/${elm.id}`}
                          className="img-product"
                        >
                          <Image
                            alt="img-product"
                            src={elm.imgSrc}
                            width={600}
                            height={800}
                          />
                        </Link>
                        <div className="content-box">
                          <div className="info">
                            <Link
                              href={`/product-detail/${elm.id}`}
                              className="name-product link text-title"
                            >
                              {elm.title}
                            </Link>
                            <div className="variant text-caption-1 text-secondary d-flex gap-1">
                              <p className="text-muted">
                                {elm.color[0].options[0].name}
                              </p>
                              /
                              <p className="text-muted">
                                {' '}
                                {elm.size[0].options[0].name}
                              </p>
                            </div>
                          </div>
                          <div className="total-price text-button">
                            <span className="count">{elm.quantity}</span>X
                            <span className="price">AED {elm.price}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="sec-total-price">
                    <div className="top border-top-0 pt-0">
                      <div className="subtotal text-button d-flex justify-content-between align-items-center">
                        <span>{t('subTotal')}</span>
                        <span className="total">AED {cart.subTotal}</span>
                      </div>
                    </div>
                    {cart?.conditions?.map((c, i) => (
                      <div key={i} className="top border-top-0 pt-0">
                        <div className="subtotal text-button d-flex justify-content-between align-items-center">
                          <span>{t(c.name)}</span>
                          <span className="total">AED {c.value}</span>
                        </div>
                      </div>
                    ))}

                    <div className="bottom">
                      <h5 className="d-flex justify-content-between">
                        <span>{t('total')}</span>
                        <span className="total-price-checkout">
                          AED {cart?.total}
                        </span>
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(CheckoutComponent);
