import PaymentFailed from '@/components/otherPages/PaymentFailed';
import PaymentSuccess from '@/components/otherPages/PaymentSuccess';

async function PaymentStatus({ params }) {
  const { status, id } = await params;
  console.log(status, id);

  return status == 'success' ? (
    <PaymentSuccess serial={id} />
  ) : (
    <PaymentFailed />
  );
}

export default PaymentStatus;
