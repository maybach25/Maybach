import Link from "next/link";
import React from "react";

function Button({ link, text, color, bg, bgHover }) {
  return (
    <Link
      href={link}
      style={{ color: color }}
      className={`btn ${color == "white" ? "btn-white-1" : "btn-black"}`}
      // className="btn-white"
    >
      {text}
    </Link>
  );
}

export default Button;
