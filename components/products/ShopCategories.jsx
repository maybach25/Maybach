"use client";

import apiClient from "@/services/apiClient";
// import { collections } from "@/data/collections";
import imgSrc from "@/public/images/collections/cls1.jpg";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function ShopCategories() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get("/categories");
        if (data.success) {
          const transformed = transformCategoriesToCollections(data.data);
          setCollections(transformed);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
        toast.error(error?.response?.data.message || error?.data.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const transformCategoriesToCollections = (categories) => {
    return categories.map((cat) => ({
      imgSrc: cat.image || imgSrc,
      alt: "collection-img",
      title: cat.name,
      count: `${cat.products_count} items`,
      slug: cat.slug,
    }));
  };
  return (
    <section className="flat-spacing">
      <div className="container">
        {loading ? (
          <div className="d-flex justify-content-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <Swiper
            dir="ltr"
            slidesPerView={5}
            spaceBetween={20}
            breakpoints={{
              1200: { slidesPerView: 5, spaceBetween: 20 },
              1000: { slidesPerView: 4, spaceBetween: 20 },
              768: { slidesPerView: 3, spaceBetween: 20 },
              480: { slidesPerView: 2, spaceBetween: 15 },
              0: { slidesPerView: 2, spaceBetween: 15 },
            }}
            modules={[Pagination, Navigation]}
            pagination={{
              clickable: true,
              el: ".spd54",
            }}
            navigation={{
              prevEl: ".snbp12",
              nextEl: ".snbn12",
            }}
          >
            {collections.map((collection, index) => (
              <SwiperSlide key={index}>
                <div className="collection-circle hover-img ">
                  <Link
                    style={{
                      width: 200,
                      height: 200,
                      backgroundImage: `url(/images/collections/cls1.jpg)`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                    href={`/category/${collection.slug}`}
                    className="img-style"
                  >
                    <Image
                      className="lazyload w-100 h-100 object-fit-cover"
                      data-src={collection.imgSrc}
                      alt={collection.alt}
                      src={collection.imgSrc}
                      width={363}
                      height={363}
                    />
                  </Link>
                  <div className="collection-content text-center">
                    <div>
                      <Link
                        href={`/category/${collection.slug}`}
                        className="cls-title"
                      >
                        <h6 className="text">{collection.title}</h6>
                        <i className="icon icon-arrowUpRight" />
                      </Link>
                    </div>
                    <div className="count text-secondary">
                      {collection.count}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}

        <div className="d-flex sw-pagination-collection sw-dots type-circle justify-content-center spd54" />
      </div>
    </section>
  );
}
