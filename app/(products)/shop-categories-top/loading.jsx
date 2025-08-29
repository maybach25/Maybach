import React from "react";

function loading() {
  return (
    <div className="position-fixed z-5 top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center bg-white">
      <div className="spinner-border" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}

export default loading;
