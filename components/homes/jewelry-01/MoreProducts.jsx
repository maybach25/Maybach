import Button from "@/components/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function MoreProducts({ data }) {
  // Only render if it's the section with id === 11
  if (!data || data.id !== 11) return null;

  const items = data.items || [];
  if (!items || items.length === 0) return null;
  return (
    <section className="px-4 mx-2 mx-0 border more-products">
      <div className="row h-100 g-0 ">
        {/* Left - 1st Item */}
        <div className="col-12 col-xl-6 p-0 pe-1">
          {items[0] && (
            <Link href={`/category/${items[0].slug}`} className="d-block h-100 overflow-hidden position-relative">
              <Image
                src={items[0].image}
                width={800}
                height={700}
                className="w-100 h-100 object-fit-cover"
                alt={items[0].name}
              />
              <div className="item-content p-4 z-5">
                <h5 className="text-white my-3 letter-1 fs-4">{items[0].name}</h5>
                <Button link={`/category/${items[0].slug}`} text="Read More" color="white" />
              </div>
              <div className="hover-overlay-1"></div>
            </Link>
          )}
        </div>

        {/* Middle - 2 stacked */}
        <div className="col-12 col-lg-6 col-xl-3 p-0 pe-1">
          <div className="d-flex flex-column gap-1 h-100">
            {[1, 2].map((index) =>
              items[index] ? (
                <Link key={index} href={`/category/${items[index].slug}`} className="d-block h-100 overflow-hidden position-relative">
                  <Image
                    src={items[index].image}
                    width={800}
                    height={700}
                    className="w-100 h-100 object-fit-cover"
                    alt={items[index].name}
                  />
                  <div className="item-content p-4 z-5">
                    <h5 className="text-white my-3 letter-1 fs-4 text-uppercase">{items[index].name}</h5>
                    <Button link={`/category/${items[index].slug}`} text="Read More" color="white" />
                  </div>
                  <div className="hover-overlay-1"></div>
                </Link>
              ) : null
            )}
          </div>
        </div>

        {/* Right - 4th item */}
        <div className="col-12 col-lg-6 col-xl-3 p-0 pe-1">
          {items[3] && (
            <Link href={`/category/${items[3].slug}`} className="d-block h-100 overflow-hidden position-relative">
              <Image
                src={items[3].image}
                width={800}
                height={700}
                className="w-100 h-100 object-fit-cover"
                alt={items[3].name}
              />
              <div className="item-content p-4 z-5">
                <h5 className="text-white my-3 letter-1 fs-4 text-uppercase">{items[3].name}</h5>
                <Button link={`/category/${items[3].slug}`} text="Read More" color="white" />
              </div>
              <div className="hover-overlay-1"></div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export default MoreProducts;
