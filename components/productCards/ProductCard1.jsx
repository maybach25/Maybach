'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useContextElement } from '@/context/Context';
import apiClient from '@/services/apiClient';
import { toast } from 'react-toastify';
import { useTranslations } from 'next-intl';
import ColorSelect from '../productDetails/ColorSelect';

export default function ProductCard1({
  product,
  gridClass = '',
  parentClass = 'card-product wow fadeInUp',
  isNotImageRatio = false,
  radiusClass = '',
}) {
  const [currentImage, setCurrentImage] = useState(product.imgSrc);
  const [loading, setLoading] = useState(false);
  const [loadingWishlst, setLoadingWishlst] = useState(false);
  const t = useTranslations('products');

  const {
    setQuickAddItem,
    addToWishlist,
    isAddedtoWishlist,
    removeFromWishlist,
    addToCompareItem,
    isAddedtoCompareItem,
    setQuickViewItem,
    addProductToCart,
    isAddedToCartProducts,
  } = useContextElement();

  useEffect(() => {
    setCurrentImage(product.imgSrc);
  }, [product]);

  const addProductToCart_ = async (product_id, quantity) => {
    setLoading(true);
    try {
      const { data } = await apiClient.post('/cart/save', {
        product_id,
        quantity,
        addons: [
          {
            choice_id: 29,
          },
        ],
      });
      if (data.success) {
        toast.success(data.message);
        console.log(product);

        addProductToCart(product, quantity);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error(error?.response?.data.message || error?.data.message);
    } finally {
      setLoading(false);
    }
  };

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
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error(
        error.response?.data.message || 'Failed to Add product to wishlist',
      );
    } finally {
      setLoadingWishlst(false);
    }
  };
  return (
    <div
      className={`${parentClass} ${gridClass} ${
        product.isOnSale ? 'on-sale' : ''
      } ${product.sizes ? 'card-product-size' : ''}`}
    >
      <div
        className={`card-product-wrapper ${
          isNotImageRatio ? 'aspect-ratio-0' : ''
        } ${radiusClass} `}
      >
        <Link
          href={{
            pathname: `/product-detail/${product.slug}`,
          }}
          className="product-img"
        >
          <Image
            className="lazyload img-product"
            src={currentImage}
            alt={product.title}
            width={600}
            height={800}
          />
          <Image
            className="lazyload img-hover"
            src={product.imgHover}
            alt={product.title}
            width={600}
            height={800}
          />
        </Link>

        <div className="list-product-btn">
          {loadingWishlst ? (
            <div className="d-flex justify-content-center text-white bg-black w-100 p-1 py-2 rounded-5">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">
                  {t('addToCart.loading')}
                </span>
              </div>
            </div>
          ) : (
            <a
              onClick={() => addToWishlist_(product.id)}
              className="box-icon wishlist btn-icon-action"
            >
              <span className="icon icon-heart" />
              <span className="tooltip">
                {isAddedtoWishlist(product.id)
                  ? t('wishlist.added')
                  : t('wishlist.add')}
              </span>
            </a>
          )}

          {/* <a
            href="#quickView"
            onClick={() => setQuickViewItem(product)}
            data-bs-toggle="modal"
            className="box-icon quickview tf-btn-loading"
          >
            <span className="icon icon-eye" />
            <span className="tooltip">{t("quickView")}</span>
          </a> */}
        </div>

        <div className="list-btn-main">
          {product.addToCart == 'Quick Add' ? (
            <a
              className="btn-main-product"
              href="#quickAdd"
              onClick={() => setQuickAddItem(product.id)}
              data-bs-toggle="modal"
            >
              {t('quickAdd')}
            </a>
          ) : (
            <div className="d-flex justify-content-center w-100">
              {/* {loading ? (
                <div className="d-flex justify-content-center text-white bg-black w-100 p-1 py-2 rounded-5">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">
                      {t("addToCart.loading")}
                    </span>
                  </div>
                </div>
              ) : product.quantity > 0 ? (
                <a
                  className="btn-main-product"
                  onClick={() => addProductToCart_(product.id, 1)}
                >
                  {isAddedToCartProducts(product.id) || product.in_cart
                    ? t("addToCart.added")
                    : t("addToCart.add")}
                </a>
              ) : (
                <p className="text-danger">{t("out_of_stoke")}</p>
              )} */}
              {/* {product.quantity == 0 && (
                // <p className="text-danger">{t("out_of_stoke")}</p>
                <a className="btn-main-product cursor-auto">{t("out_of_stoke")}</a>
              )} */}
            </div>
          )}
        </div>
      </div>

      <div className="card-product-info">
        <Link href={`/product-detail/${product.slug}`} className="title link">
          {product.title}
        </Link>
        <span className="price">
          {product.oldPrice && (
            <span className="old-price">
              {t.rich('price.oldPrice', {
                price: product.oldPrice.toFixed(2),
                // price: 0,
              })}
            </span>
          )}{' '}
          {t.rich('price.currentPrice', {
            price: product.price?.toFixed(2),
            // price: 0,
          })}
        </span>
        {product?.colors && (
          <ColorSelect
            showName={false}
            name={product?.colors[0].name}
            colorOptions={product?.colors[0].options}
          />
        )}
      </div>
    </div>
  );
}
