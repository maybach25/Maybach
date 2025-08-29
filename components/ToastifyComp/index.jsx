"use client"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ToastifyComp() {

  return (
    <ToastContainer
      position="top-center"
      theme="colored"
      style={{ width: "max-content" }}
      
    />
  );
}

export default ToastifyComp;
