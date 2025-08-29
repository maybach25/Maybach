import Footer1 from '@/components/footers/Footer1';
import NewHeader from '@/components/headers/newHeader/NewHeader';
import OrderDetails1 from '@/components/my-account/OrderDetails1';

async function OrderDetails({ params }) {
  const { serial } = await params;
  return (
    <>
      <NewHeader />
      <div
        style={{ paddingBlock: 100 }}
        className="border-top d-flex align-items-center"
      >
        <OrderDetails1 serial={serial} />
      </div>
      <Footer1 />
    </>
  );
}

export default OrderDetails;
