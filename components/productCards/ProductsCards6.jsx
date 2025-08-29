'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import CountdownTimer from '../common/Countdown';

import { useContextElement } from '@/context/Context';
import ColorSelect from '../productDetails/ColorSelect';
import SizeSelect from '../productDetails/SizeSelect';
import apiClient from '@/services/apiClient';
import { toast } from 'react-toastify';
import { useTranslations } from 'next-intl';
import QuantitySelect from '../productDetails/QuantitySelect';
export default function ProductsCards6({ product }) {
  const [currentImage, setCurrentImage] = useState(product.imgSrc);
  const [selectedSize, setSelectedSize] = useState();
  const [quantity, setQuantity] = useState(1);
  const {
    setQuickAddItem,
    addToWishlist,
    isAddedtoWishlist,
    addToCompareItem,
    isAddedtoCompareItem,
    setQuickViewItem,
    addProductToCart,
    isAddedToCartProducts,
  } = useContextElement();
  const t = useTranslations('products');
  const [loadingAddToCart, setLoadingAddToCart] = useState(false);
  const [loadingWishlst, setLoadingWishlst] = useState(false);

  const addToWishlist_ = async (product_id) => {
    setLoadingWishlst(true);
    try {
      const { data } = await apiClient.post(`/wishlist/toggle/${product_id}`);
      if (data.success) {
        toast.success(data.message);
        addToWishlist(product_id);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error(error?.response?.data.message || error?.data.message);
    } finally {
      setLoadingWishlst(false);
    }
  };

  const addProductToCart_ = async (product_id, quantity) => {
    setLoadingAddToCart(true);
    try {
      const { data } = await apiClient.post('/cart/save', {
        product_id,
        quantity,
        color: '',
        size: selectedSize?.option_value_id,
      });
      if (data.success) {
        toast.success(data.message);
        addProductToCart(product, quantity);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error(error?.response?.data.message || error?.data.message);
    } finally {
      setLoadingAddToCart(false);
    }
  };

  useEffect(() => {
    setCurrentImage(product.imgSrc);
  }, [product]);
  return (
    <div
      className="card-product style-list"
      data-availability="In stock"
      data-brand="gucci"
    >
      <div className="card-product-wrapper">
        <Link href={`/product-detail/${product.slug}`} className="product-img">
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
      </div>
      <div className="card-product-info">
        <Link href={`/product-detail/${product.slug}`} className="title link">
          {product.title}
        </Link>
        <span className="price current-price">
          {product.oldPrice && (
            <span className="old-price">AED {product.oldPrice}</span>
          )}{' '}
          AED {product.price}
        </span>
        <p className="description text-secondary text-line-clamp-2">
          <div
            dangerouslySetInnerHTML={{
              __html: product?.description,
            }}
          />
        </p>
        <div className="variant-wrap-list">
          <div className="tf-product-info-choose-option">
            {product?.colors.map((c) => (
              <ColorSelect
                key={c.id || c.name}
                showName={true}
                name={c.name}
                colorOptions={c.options}
              />
            ))}
            {product?.sizes.map((s) => (
              <SizeSelect
                key={s.id || s.name}
                name={s.name}
                options={s.options}
                setSelectedSize={setSelectedSize}
                selectedSize={selectedSize}
              />
            ))}
          </div>

          {product?.quantity ? (
            <div className="tf-product-info-quanatity">
              <div className="title mb_12">{t('quantity')}:</div>
              <QuantitySelect
                maxQty={product?.quantity}
                quantity={
                  isAddedToCartProducts(product?.id) || product?.in_cart
                    ? cartProducts.filter(
                        (elm) => elm.product_id == product?.id,
                      )[0]?.quantity
                    : quantity
                }
                setQuantity={(qty) => {
                  if (isAddedToCartProducts(product?.id || product?.in_cart)) {
                    console.log(product?.id, qty);

                    updateQuantity(product?.id, qty);
                  } else {
                    setQuantity(qty);
                  }
                }}
              />
            </div>
          ) : null}
          <div>
            <div className="tf-product-info-by-btn mb_10 d-flex align-items-center gap">
              {loadingAddToCart ? (
                <div className="d-flex justify-content-center text-white bg-black w-100 p-1 py-2 rounded-5">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">
                      {t('addToCart.loading')}
                    </span>
                  </div>
                </div>
              ) : product && product.quantity > 0 ? (
                selectedSize ? (
                  <a
                    onClick={() => addProductToCart_(product?.id, quantity)}
                    className="btn-style-2 flex-grow-1 text-btn-uppercase fw-6 btn-add-to-cart"
                  >
                    <span>{t('cart.addToCart')}</span>
                  </a>
                ) : (
                  <div className="alert alert-danger py-0 py-2 mt-2 ">
                    {t('selectSize')}{' '}
                  </div>
                )
              ) : (
                <p className="text-danger">{t('out_of_stoke')}</p>
              )}
              {loadingWishlst ? (
                <div className="d-flex justify-content-center text-white bg-black p-1 py-2 rounded-5">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">
                      {t('addToCart.loading')}
                    </span>
                  </div>
                </div>
              ) : (
                <a
                  onClick={() => addToWishlist_(product?.id)}
                  className="box-icon hover-tooltip text-caption-2 wishlist btn-icon-action"
                >
                  <span className="icon icon-heart" />
                  <span className="tooltip text-caption-2">
                    {isAddedtoWishlist(product?.id)
                      ? t('wishlist.alreadyAdded')
                      : t('wishlist.add')}
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
