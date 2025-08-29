"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import Link from "next/link";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useTranslations } from "next-intl";

export default function Hero1({ sliders }) {
  const dir = localStorage.getItem("locale") == "ar" ? "rtl" : "ltr";
  const items = sliders?.items;
  const t = useTranslations("hero");
  return (
    <section className="tf-slideshow slider-style2 slider-effect-fade vh-100">
      <Swiper
        dir={dir}
        spaceBetween={0}
        loop={true}
        speed={1500}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        slidesPerView={1}
        breakpoints={{
          768: {
            slidesPerView: 1,
          },
        }}
        modules={[Pagination, Autoplay, Navigation]}
        pagination={{
          clickable: true,
          el: ".spd55",
        }}
        navigation={{
          prevEl: ".snbp15",
          nextEl: ".snbp16",
        }}
        className="swiper tf-sw-slideshow position-relative"
        style={{ height: "95vh" }}
      >
        {items?.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="wrap-slider position-relative"
              style={{ height: "95vh" }}
            >
              <Image
                alt={slide.title}
                src={slide.image}
                fill
                sizes="100vw"
                className="object-fit-cover"
                priority={index === 0}
              />
              <div
                dir={dir}
                className={`position-absolute bottom-0 ${
                  dir == "rtl" ? "end-0" : "start-0"
                } p-5 z-1001 w-50 m-5`}
              >
                <div className="container">
                  <div className="content-slider position-relative z-1001 ">
                    <div className="box-title-slider">
                      <div className="text-white fs-2 fw-bold letter-1 d-none d-lg-block">
                        {slide.title}
                      </div>
                      <div className="text-white fs-4 fw-bold letter-1 d-lg-none">
                        {slide.title}
                      </div>
                      <span className="d-block h-1px bg-white my-2 w-100px"></span>
                      <p className="m-0 text-sm text-light d-none d-sm-block">
                        {slide.description}
                      </p>
                    </div>
                    <div className="box-btn-slider">
                      <Link
                        href={slide.url ? slide.url : "/"}
                        className="tf-btn btn-fill btn-white"
                      >
                        <span className="text text-uppercase">
                          {t("btn_see_more")}
                        </span>
                        <i className="icon icon-arrowUpRight" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hover-overlay-h z-3 opacity-100"></div>

              {/* <div
                style={{
                  background: "rgba(0, 0, 0, .1)",
                  pointerEvents: "none",
                }}
                className="position-absolute top-0 bottom-0 w-100 h-100 start-0 end-0 z-3"
              ></div> */}
            </div>
          </SwiperSlide>
        ))}

        <div
          dir="ltr"
          className="position-absolute w-100 h-40px top-50 start-0 z-1000 d-flex align-items-center justify-content-between px-lg-4 text-white translate-middle-y"
        >
          <div className="btn text-white-50 hover-white snbp15">
            <i className="icon icon-arrLeft fs-3" />
          </div>
          <div className="btn text-white-50 hover-white snbp16">
            <i className="icon icon-arrRight fs-3" />
          </div>
        </div>

        {/* Pagination */}
        <div className="d-none d-md-flex position-absolute bottom-0 start-50 translate-middle-x z-1000 justify-content-center pb-5">
          <div className="custom-pagination d-flex gap-2 align-items-center spd55" />
        </div>
      </Swiper>
    </section>
  );
}
