"use client";
import { useContextElement } from "@/context/Context";
import apiClient from "@/services/apiClient";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import { toast } from "react-toastify";

function AddToWishlist({ product_id }) {
  const { addToWishlist, isAddedtoWishlist, removeFromWishlist } =
    useContextElement();
  const [loadingWishlst, setLoadingWishlst] = useState(false);
  const t = useTranslations("products");

  const addToWishlist_ = async (product_id) => {
    setLoadingWishlst(true);
    try {
      if (isAddedtoWishlist(product_id)) {
        removeFromWishlist(product_id);
      }
      const { data } = await apiClient.post(`/wishlist/toggle/${product_id}`);
      if (data.success) {
        toast.success(data.message);
        addToWishlist(product_id);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error(error.response?.data.message || error?.data.message);
    } finally {
      setLoadingWishlst(false);
    }
  };

  return (
    <div className="list-product-btn">
      {loadingWishlst ? (
        <div className="d-flex justify-content-center text-white bg-black w-100 p-1 py-2 rounded-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">{t("addToCart.loading")}</span>
          </div>
        </div>
      ) : (
        <a
          onClick={() => addToWishlist_(product_id)}
          className="box-icon wishlist btn-icon-action fs-2 visible opacity-100"
        >
          <span className="icon icon-heart" />
          <span className="tooltip">
            {isAddedtoWishlist(product_id)
              ? t("wishlist.added")
              : t("wishlist.add")}
          </span>
        </a>
      )}
    </div>
  );
}

export default AddToWishlist;
