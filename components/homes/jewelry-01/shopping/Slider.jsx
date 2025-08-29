"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import Slide from "./Slide";

function Slider({ slides }) {
  return (
    <div className="tf-slideshow slider-style2 slider-effect-fade bg-light ">
      <Swiper
        dir="ltr"
        spaceBetween={32}
        loop={true}
        breakpoints={{
          // When window width is >= 992px
          1300: {
            slidesPerView: 2,
          },
          // When window width is < 992px
          0: {
            slidesPerView: 1,
          },
        }}
        modules={[Autoplay, Navigation]}
        navigation={{
          prevEl: ".prevPro",
          nextEl: ".nextPro",
        }}
        className="swiper pe-3"
      >
        {slides?.map((slide) => (
          <SwiperSlide key={slide.id}>
            <Slide item={slide} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="nav-sw style-line nav-sw-left d-flex prevPro">
        <i className="icon icon-arrLeft" />
      </div>
      <div className="nav-sw style-line nav-sw-right d-flex nextPro">
        <i className="icon icon-arrRight" />
      </div>
    </div>
  );
}

export default Slider;
