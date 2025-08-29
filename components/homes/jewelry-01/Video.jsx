import Button from "@/components/button";
import { getTranslations } from "next-intl/server";
import React from "react";

async function Video({ data }) {
  const t = await getTranslations("home");
  return (
    <section className="py-5 my-5">
      <div
        style={{
          height: "89vh",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          <source src={data?.file} type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>
        <div
          style={{
            background: "rgba(0, 0, 0, .3)",
          }}
          className="position-absolute top-0 bottom-100 w-100 h-100 start-0 end-0"
        ></div>
      </div>
      <div className="text-center mb-5 mt-3">
        <Button text={t("explore")} link={data?.url ?? "/"} color={"#000"} />
      </div>
    </section>
  );
}

export default Video;
