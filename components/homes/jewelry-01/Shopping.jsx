"use client";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Slider from "./shopping/Slider";

const Shopping = ({data}) => {  
  return (
    <section className="my-5 text-center">
      <div className="container py-4">
        <h5 className=" fs-5 lh-1 letter-1 text-uppercas text-sm mb-1">
          {data?.name}
        </h5>
        <h3 className="mb-2 fw-bold text-uppercase fs-2 letter-1">
         {data?.title}
        </h3>
        <span className="d-block h-3px bg-black my-4 w-100px mx-auto"></span>

        <p className=" mx-auto" style={{ maxWidth: "830px" }}>
         {data?.description}
        </p>
      </div>
      <div className="container mt-3">
        <Slider slides={data?.items} />
      </div>
    </section>
  );
};
export default Shopping;
