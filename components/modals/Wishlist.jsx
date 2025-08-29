'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useContextElement } from '@/context/Context';
import apiClient from '@/services/apiClient';
import { toast } from 'react-toastify';
import { useTranslations } from 'next-intl';

export default function Wishlist() {
  const { removeFromWishlist, wishList } = useContextElement();
  const [items, setItems] = useState([]);
  const [loadingWishlst, setLoadingWishlst] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const t = useTranslations('wishlist');

  const removeFromWishlist_ = async (product_id) => {
    setLoadingWishlst(true);
    try {
      const { data } = await apiClient.post(`/wishlist/toggle/${product_id}`);
      if (data.success) {
        toast.success(data.message);
        removeFromWishlist(product_id);
      }
    } catch (error) {
      console.error('Error in remove product from wishlist:', error);
      toast.error(error.response?.data.message || error?.data.message);
    } finally {
      setLoadingWishlst(false);
    }
  };

  useEffect(() => {
    setItems([...allProducts.filter((elm) => wishList.includes(elm.id))]);
  }, [wishList, allProducts]);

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
      description: product.description,
      summary: product.summary,
    }));
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await apiClient.get('/products');
        if (data.success) {
          const transformedProducts = transformProductData(data.data);
          setAllProducts(transformedProducts);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        toast.error(error.response?.data.message || error?.data.message);
      }
    };

    fetchProducts();
  }, [t]);

  return (
    <div className="modal fullRight fade modal-wishlist" id="wishlist">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="header">
            <h5 className="title">{t('title')}</h5>
            <span
              className="icon-close icon-close-popup"
              data-bs-dismiss="modal"
            />
          </div>
          <div className="wrap">
            {loadingWishlst ? (
              <div className="d-flex justify-content-center text-white bg-black w-100 p-1 py-2 rounded-5">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">{t('loading')}</span>
                </div>
              </div>
            ) : (
              <div className="tf-mini-cart-wrap">
                <div className="tf-mini-cart-main">
                  <div className="tf-mini-cart-sroll">
                    {items.length ? (
                      <div className="tf-mini-cart-items">
                        {items.map((elm, i) => (
                          <div
                            key={i}
                            className="tf-mini-cart-item file-delete"
                          >
                            <div className="tf-mini-cart-image">
                              <Image
                                className="lazyload"
                                alt=""
                                src={elm.imgSrc}
                                width={600}
                                height={800}
                              />
                            </div>
                            <div className="tf-mini-cart-info flex-grow-1">
                              <div className="mb_12 d-flex align-items-center justify-content-between flex-wrap gap-12">
                                <div className="text-title">
                                  <Link
                                    href={`/product-detail/${elm.slug}`}
                                    className="link text-line-clamp-1"
                                  >
                                    {elm.title}
                                  </Link>
                                </div>

                                <div
                                  className="text-button tf-btn-remove remove"
                                  onClick={() => removeFromWishlist_(elm.id)}
                                >
                                  {t('remove')}
                                </div>
                              </div>
                              <div className="d-flex align-items-center justify-content-between flex-wrap gap-12">
                                {/* <div className="text-secondary-2">
                                  {t("sizeColor")}
                                </div> */}
                                <div className="text-button">
                                  AED {elm.price}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 text-center">
                        <h6>{t('emptyTitle')}</h6>
                        <p className="mb-3">{t('emptyDescription')}</p>
                        <Link className="btn-line" href="/shop-categories-top">
                          {t('exploreProducts')}
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
                <div className="tf-mini-cart-bottom">
                  <Link
                    href={`/wish-list`}
                    className="btn-style-2 w-100 radius-4 view-all-wishlist"
                  >
                    <span className="text-btn-uppercase">{t('viewAll')}</span>
                  </Link>
                  <Link
                    href={`/shop-categories-top`}
                    className="text-btn-uppercase"
                  >
                    {t('continueShopping')}
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
