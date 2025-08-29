"use client";

import { useContextElement } from "@/context/Context";
import { useEffect, useState } from "react";
import ProductCard1 from "../productCards/ProductCard1";
import Pagination from "../common/Pagination";
import Link from "next/link";
import apiClient from "@/services/apiClient";
import { useTranslations } from "next-intl";
import { toast } from "react-toastify";

export default function Wishlist() {
  const t = useTranslations("wishlist");
  const { updateWishList } = useContextElement();
  const [wishList, setWishList] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const transformProductData = (apiProducts) => {
    return apiProducts.map((product) => ({
      id: product.id,
      slug: product.slug,
      title: product.name,
      price: product.price,
      in_cart: product.in_cart,
      imgSrc: product.image,
      imgHover: product.image,
      isOnSale: false,
      filterBrands: ["Maybach"],
      inStock: true,
      filterColor:
        product.product_variants
          .find((v) => v.name === "Colors")
          ?.options.map((opt) => opt.name) || [],
      filterSizes:
        product.product_variants
          .find((v) => v.name === "Size")
          ?.options.map((opt) => opt.name) || [],
      description: product.description,
      summary: product.summary,
    }));
  };

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.get("/wishlist");
      if (data.success) {
        const transformedProducts = transformProductData(data.data);
        setWishList(transformedProducts);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error(error?.response?.data.message || error?.data.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setItems(wishList);
  }, [wishList]);

  useEffect(() => {
    fetchWishlist();
  }, [t]);

  useEffect(() => {
    fetchWishlist();
  }, [updateWishList]);

  return (
    <section className="flat-spacing">
      {loading ? (
        <div className="d-flex justify-content-center text-black bg-white w-100 vh-100 p-1 py-2 rounded-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">{t("loading")}</span>
          </div>
        </div>
      ) : (
        <div className="container">
          {items.length ? (
            <div className="tf-grid-layout tf-col-2 md-col-3 xl-col-4">
              {items.map((product, i) => (
                <ProductCard1 key={i} product={product} />
              ))}
            </div>
          ) : (
            <div className="p-5 text-center">
              <h4>{t("emptyTitle")}</h4>
              <p className="mb-3">{t("emptyDescription")}</p>
              <Link className="btn-line" href="/shop-categories-top">
                {t("exploreProducts")}
              </Link>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
