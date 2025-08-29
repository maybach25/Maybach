// components/Avatar.js
import Image from "next/image";
// import styles from "./Avatar.module.css"; // CSS Module

export default function Avatar({ src, alt, size = "md", className = "" }) {
  return (
    <div className={`avatar ${size} ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt || "User avatar"}
          width={
            size === "sm" ? 32 : size === "md" ? 48 : size === "lg" ? 64 : 96
          }
          height={
            size === "sm" ? 32 : size === "md" ? 48 : size === "lg" ? 64 : 96
          }
          className='avatar-image'
        />
      ) : (
        <div className="placeholder">
          <span className="initials">
            {alt ? alt.charAt(0).toUpperCase() + alt.charAt(1).toLowerCase() : "U"}
          </span>
        </div>
      )}
    </div>
  );
}
