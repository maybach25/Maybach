'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { getOrders } from '@/services/account/orders';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const t = useTranslations('cart.orders');

  useEffect(() => {
    async function fetchOrders() {
      try {
        const data = await getOrders();
        setOrders(data || []);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  return (
    <div className="my-account-content">
      <div className="account-orders">
        <h4 className="title-account mb-4">{t('title')}</h4>

        {loading ? (
          <p>{t('loading')}</p>
        ) : orders.length === 0 ? (
          <p className="text-muted">{t('empty')}</p>
        ) : (
          <div className="wrap-account-order table-responsive">
            <table className="table table-order table-bordered">
              <thead>
                <tr>
                  <th className="fw-6 text-start">{t('order')}</th>
                  <th className="fw-6 text-start">{t('date')}</th>
                  <th className="fw-6 text-start">{t('status')}</th>
                  <th className="fw-6 text-start">{t('total')}</th>
                  {/* <th className="fw-6 text-start">{t("actions")}</th> */}
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr className="tf-order-item" key={order.id}>
                    <td>
                      <Link
                        href={`/my-account-orders-details/${order.reference_no}`}
                      >
                        {order.reference_no}
                      </Link>
                    </td>
                    <td>{order.created_at_format}</td>
                    <td>{order.status_format}</td>
                    <td>AED {order.total_price}</td>
                    {/* <td>
                      <Link
                        href={`/my-account-orders-details?id=${order.id}`}
                        className="tf-btn btn-fill radius-4 btn-sm"
                      >
                        <span className="text">{t("view")}</span>
                      </Link>
                    </td> */}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
