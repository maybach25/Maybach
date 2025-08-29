"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

function Timeless({ data }) {
  const [isHover, setIsHover] = useState(false);
  const onHover = () => {
    setIsHover(true);
  };
  const onHoverEnd = () => {
    setIsHover(false);
  };

  return (
    <section className="container-fluid py-5 my-5">
      <div className=" text-center">
        <h3 className=" fs-2 letter-1">{data?.title}</h3>

        <span className="d-block h-2px bg-black my-4 w-100px mx-auto"></span>
        <p style={{ maxWidth: "650px" }} className="text-sm mx-auto">
          {data?.description}
        </p>
      </div>
      <div className="img-container my-5 position-relative">
        <Image
          alt="image-timeless"
          width={1480}
          height={635}
          className="w-100 h-100 object-fit-fill"
          src={data?.file}
        />
        <Link
          href={"/"}
          onMouseEnter={onHover}
          onMouseLeave={onHoverEnd}
          className="position-absolute top-0 bottom-0 start-50 translate-middle-x mt-5 translate-middle w-50 h-75 "
        ></Link>
        <div
          onMouseEnter={onHover}
          onMouseLeave={onHoverEnd}
          style={{ width: "25%", height: "20%" }}
          className={`position-absolute top-0 bottom-0 start-0 m-5 box-shadow d-flex align-items-center px-3 bg-white ${
            isHover ? " opacity-100" : " opacity-0"
          }`}
        >
          <div className="d-flex gap-3 align-items-center">
            <div style={{ width: 100, height: 100 }} className="">
              <Image
                alt="image-timeless"
                width={1920}
                height={1920}
                className="w-100 h-100 object-fit-fill"
                src={data?.items[0]?.image || ""}
              />
            </div>
            <div className="">
              <Link href={data?.urlc || ""} className="fw-bold letter-1">
                {data?.items[0]?.name || ""}
              </Link>
              <p className="fs-sm"> {data?.items[0]?.summary}</p>
              <p className="fw-bold mt-2">{data?.items[0]?.price}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Timeless;
