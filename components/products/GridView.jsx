import React from "react";
import ProductCard1 from "../productCards/ProductCard1";
import Pagination from "../common/Pagination";

export default function GridView({
  activeLayout,
  products,
  pagination = true,
}) {
  const itemsCount = 2 * activeLayout;
  const totalPages = Math.ceil(activeLayout / itemsCount);
  // console.log(itemsCount, activeLayout, products.length, totalPages);

  return (
    <>
      {products.map((product, index) => (
        <ProductCard1 key={index} product={product} gridClass="grid" />
      ))}
      {/* pagination */}
      {/* {pagination ? (
        <ul className="wg-pagination justify-content-center">
          <Pagination totalPages={totalPages} />
        </ul>
      ) : (
        ""
      )} */}
    </>
  );
}
