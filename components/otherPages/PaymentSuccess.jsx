import Link from 'next/link';
import NewHeader from '../headers/newHeader/NewHeader';
import Footer1 from '../footers/Footer1';
import { getTranslations } from 'next-intl/server';
import OrderDetails1 from '../my-account/OrderDetails1';

export default async function PaymentSuccess({ serial }) {
  const t = await getTranslations('checkout.paymentSuccess');

  return (
    <>
      <NewHeader />
      <div style={{ marginTop: 180 }} className="container pb-5">
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <div className="mb-4">
              <i
                style={{ fontSize: 70 }}
                className="icon icon-checkCircle text-success"
              />
            </div>
            <h1 className="mb-3">{t('title')}</h1>
            <p className="lead mb-4">{t('message')}</p>

            {/* <div className="d-flex justify-content-center gap-3">
              <Link
                href="/shop-categories-top"
                className="tf-btn btn-white radius-4 has-border"
              >
                <span className="text">{t('continueShopping')}</span>
              </Link>
              <Link
                href="/my-account-orders"
                className="tf-btn btn-file radius-4"
              >
                <span className="text">{t('viewOrders')}</span>
              </Link>
            </div> */}
          </div>
          <div className="border-top">
            <OrderDetails1 serial={serial} />
          </div>
        </div>
      </div>
      <Footer1 />
    </>
  );
}
