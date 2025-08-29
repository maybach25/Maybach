import Button from "@/components/button";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

async function Exclusive({ data }) {
  const t = await getTranslations('home')
  return (
    <section className="py-5 my-5">
      <div className=" text-center mb-5">
        <h3 className=" fs-2 letter-1">
          {data?.title.split("SL")[0]} SL
          <br />
          {data?.title.split("SL")[1]}
        </h3>
        <span className="d-block h-2px bg-black my-4 w-100px mx-auto"></span>
        <p style={{ maxWidth: "650px" }} className="text-sm mx-auto">
          {data?.description}{" "}
        </p>
      </div>
      <div
        style={{
          height: "89vh",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <Image
          alt="image-exclusive"
          width={1521}
          height={550}
          className="w-100 h-100 object-fit-cover"
          src={data?.file}
        />
        <div
          style={{
            background: "rgba(0, 0, 0, .1)",
            // "radial-gradient(circle, rgba(0, 212, 255, 0) 100%, black 100%)",
          }}
          className="position-absolute top-0 bottom-100 w-100 h-100 start-0 end-0"
        ></div>
      </div>
      <div className="text-center mb-5 mt-3">
        <Button text={t("explore")} link={data?.url??'/'} color={"black"} />
      </div>
    </section>
  );
}

export default Exclusive;
