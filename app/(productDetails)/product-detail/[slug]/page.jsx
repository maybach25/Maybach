import Footer1 from "@/components/footers/Footer1";
import NewHeader from "@/components/headers/newHeader/NewHeader";
import Details1 from "@/components/productDetails/details/Details1";

export const metadata = {
  title: "Home || Maypach - Modern Accessories eCommerce by Nizk",
  description:
    "Maypach by Nizk - A modern, stylish eCommerce website for accessories and more.",
};

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;

  return (
    <>
      <NewHeader />
      <Details1 slug={slug} />
      {/* <Descriptions1 /> */}
      {/* <RelatedProducts /> */}
      <Footer1 hasPaddingBottom />
    </>
  );
}
