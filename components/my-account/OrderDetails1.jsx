'use client';
import apiClient from '@/services/apiClient';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useEffect, useState } from 'react';

function OrderDetails1({ serial }) {
  const [order, setOrder] = useState({});
  const t = useTranslations('cart');
  useEffect(() => {
    const getOrder = async () => {
      try {
        const { data } = await apiClient.get(`/orders/${serial}`);
        if (data.success) {
          setOrder(data.data);
        }
      } catch (error) {
        console.error('Error fetching order:', error);
      }
    };
    getOrder();
  }, []);

  return (
    <section className="w-100 mt-5">
      <h5 className=" mb-4 py-2 px-3 border wmax mx-auto">
        {t('reference_number')} : {serial}
      </h5>
      <div className="container ">
        <div className="row">
          <div className="col-md-8">
            {order.items?.length ? (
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
                    {order.items?.map((elm, i) => (
                      <tr key={i} className="tf-cart-item file-delete">
                        <td className="tf-cart-item_product">
                          {/* <div className="img-box">
                            <Image
                              alt="product"
                              src={elm?.image || ''}
                              width={600}
                              height={800}
                            />
                          </div> */}
                          <div className="cart-info">
                            <div className="cart-title link">{elm.name}</div>
                            <div className="variant-box">
                              {elm.options.map((o, i) => (
                                <p key={i} className="text-muted">
                                  {o.option_value}
                                  {i != elm.options.length - 1 && '/'}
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
                          <div className="wg-quantity d-flex justify-content-center align-items-center">
                            {elm.quantity}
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
                      </tr>
                    ))}
                  </tbody>
                </table>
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
          <div className="col-md-4 ">
            <div className="fl-sidebar-cart h-100 d-flex align-items-center w-100">
              <div className="box-order bg-surface w-100">
                <h5 className="title">{t('orderSummary.title')}</h5>
                <div className="subtotal text-button d-flex justify-content-between align-items-center">
                  <span>{t('orderSummary.subtotal')}</span>
                  <span className="total">AED {order.subtotal_price}</span>
                </div>
                <div className="subtotal text-button d-flex justify-content-between align-items-center ">
                  <span>{t('delivery_fees')}</span>
                  <span className="total">AED {order.delivery_fees}</span>
                </div>
                <div className="subtotal text-button d-flex justify-content-between align-items-center ">
                  <span>{t('coupon_discount')}</span>
                  <span className="total">AED {order.discount}</span>
                </div>
                <h5 className="total-order d-flex justify-content-between align-items-center">
                  <span>{t('orderSummary.total')}</span>
                  <span className="total">AED {order.total_price}</span>
                </h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrderDetails1;
