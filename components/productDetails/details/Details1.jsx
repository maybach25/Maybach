'use client';
import React, { useEffect, useState } from 'react';
import Slider1 from '../sliders/Slider1';
import ColorSelect from '../ColorSelect';
import SizeSelect from '../SizeSelect';
import QuantitySelect from '../QuantitySelect';
import Image from 'next/image';
import { useContextElement } from '@/context/Context';
import ProductStikyBottom from '../ProductStikyBottom';
import { useRouter, useSearchParams } from 'next/navigation';
import apiClient from '@/services/apiClient';
import { toast } from 'react-toastify';
import Breadcumb from '../Breadcumb';
import { useTranslations } from 'next-intl';
export default function Details1({ slug }) {
  const [activeColor, setActiveColor] = useState('gray');
  const [quantity, setQuantity] = useState(1);
  const {
    addProductToCart,
    isAddedToCartProducts,
    addToWishlist,
    isAddedtoWishlist,
    isAddedtoCompareItem,
    addToCompareItem,
    cartProducts,
    updateQuantity,
  } = useContextElement();

  const t = useTranslations('products');
  const [product, setProduct] = useState();
  const [pymtMethods, setPymtMethods] = useState([]);
  const [loading, setLoading] = useState();
  const [loadingPymtMethds, setLoadingPymtMethds] = useState(false);
  const [loadingAddToCart, setLoadingAddToCart] = useState(false);
  const [loadingWishlst, setLoadingWishlst] = useState(false);
  const [selectedSize, setSelectedSize] = useState();
  const router = useRouter();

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

  const transformProductData = (apiProduct) => {
    return {
      id: apiProduct?.id,
      title: apiProduct?.name,
      slug: apiProduct?.slug,
      description: apiProduct?.description,
      quantity: apiProduct?.quantity,
      price: apiProduct?.price,
      in_cart: apiProduct?.in_cart,
      imgSrc: apiProduct?.image,
      imgHover: apiProduct?.image, // Using same image for hover since API doesn't provide separate one
      variants: apiProduct?.product_variants,
      color: apiProduct?.product_variants.filter((o) => o.is_color == true),
      size: apiProduct?.product_variants.filter((o) => o.is_color == false),
      description: apiProduct?.description,
      summary: apiProduct?.summary,
      gallery: apiProduct?.gallery,
    };
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get(`/products?slug=${slug}`);
        if (data.success) {
          const transformedProducts = transformProductData(data.data[0]);
          setProduct(transformedProducts);
          const newSlug = decodeURIComponent(slug);
          if (newSlug != data.data[0].slug) {
            router.push(`/product-detail/${data.data[0].slug}`);
          } else {
            setLoading(false);
          }
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error(error?.response?.data.message || error?.data.message);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (product?.size[0]?.is_hidden) {
      setSelectedSize(product?.size[0].options[0]);
    }
  }, [product?.size]);

  return (
    <>
      <Breadcumb p={product} />
      {loading ? (
        <div className="position-fixed z-5 top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center bg-white">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        // </div>
        <section className="flat-spacing">
          <div className="tf-main-product section-image-zoom">
            <div className="container">
              <div className="row">
                {/* Product default */}
                <div className="col-md-6">
                  <div className="tf-product-media-wrap sticky-top">
                    <Slider1
                      gallery={
                        product?.gallery.length > 0
                          ? product?.gallery
                          : [product?.image]
                      }
                      setActiveColor={setActiveColor}
                      activeColor={activeColor}
                      firstItem={product?.imgSrc}
                    />
                  </div>
                </div>
                {/* /Product default */}
                {/* tf-product-info-list */}
                <div className="col-md-6">
                  <div className="tf-product-info-wrap position-relative mw-100p-hidden ">
                    <div className="tf-zoom-main" />
                    <div className="tf-product-info-list other-image-zoom">
                      <div className="tf-product-info-heading">
                        <div className="tf-product-info-name">
                          {/* <div className="text text-btn-uppercase">
                            Clothing
                          </div> */}
                          <h3 className="name">{product?.title}</h3>
                          {/* <div className="sub">
                            <div className="tf-product-info-rate">
                              <div className="list-star">
                                <i className="icon icon-star" />
                                <i className="icon icon-star" />
                                <i className="icon icon-star" />
                                <i className="icon icon-star" />
                                <i className="icon icon-star" />
                              </div>
                              <div className="text text-caption-1">
                                ({t("reviews", { count: 134 })})
                              </div>
                            </div>
                            <div className="tf-product-info-sold">
                              <i className="icon icon-lightning" />
                              <div className="text text-caption-1">
                                18&nbsp;sold in last&nbsp;32&nbsp;hours
                              </div>
                            </div>
                          </div> */}
                        </div>
                        <div className="tf-product-info-desc">
                          <div className="tf-product-info-price">
                            <h5 className="price-on-sale font-2">
                              {' '}
                              AED {product?.price}
                            </h5>
                            {product?.oldPrice ? (
                              <>
                                <div className="compare-at-price font-2">
                                  {' '}
                                  AED {product?.oldPrice}
                                </div>
                                {/* <div className="badges-on-sale text-btn-uppercase">
                                  -25%
                                </div> */}
                              </>
                            ) : (
                              ''
                            )}
                          </div>
                          <div
                            dangerouslySetInnerHTML={{
                              __html: product?.description,
                            }}
                          />
                        </div>
                      </div>
                      <div className="tf-product-info-choose-option">
                        {product?.variants?.map((v) =>
                          v.is_color ? (
                            <ColorSelect
                              key={v.id || v.name}
                              showName={true}
                              name={v.name}
                              colorOptions={v.options}
                            />
                          ) : (
                            !v.is_hidden && (
                              <SizeSelect
                                key={v.id || v.name}
                                name={v.name}
                                options={v.options}
                                setSelectedSize={setSelectedSize}
                                selectedSize={selectedSize}
                              />
                            )
                          ),
                        )}

                        {selectedSize ? (
                          <div className="tf-product-info-quanatity">
                            <div className="title mb_12">{t('quantity')}:</div>
                            <QuantitySelect
                              maxQty={selectedSize?.quantity}
                              quantity={
                                isAddedToCartProducts(product?.id) ||
                                product?.in_cart
                                  ? cartProducts.filter(
                                      (elm) => elm.product_id == product?.id,
                                    )[0]?.quantity
                                  : quantity
                              }
                              setQuantity={(qty) => {
                                if (
                                  isAddedToCartProducts(
                                    product?.id || product?.in_cart,
                                  )
                                ) {
                                  updateQuantity(product?.id, qty);
                                } else {
                                  setQuantity(qty);
                                }
                              }}
                            />
                          </div>
                        ) : null}
                        <div>
                          <div className="tf-product-info-by-btn mb_10">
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
                                  onClick={() =>
                                    addProductToCart_(product?.id, quantity)
                                  }
                                  className="btn-style-2 flex-grow-1 text-btn-uppercase fw-6 btn-add-to-cart"
                                >
                                  <span>{t('cart.addToCart')}</span>
                                </a>
                              ) : product?.size.length == 0 ? null : (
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
                        {/* <div className="tf-product-info-help">
                          <div className="tf-product-info-extra-link">
                            <a
                              href="#ask_question"
                              data-bs-toggle="modal"
                              className="tf-product-extra-icon"
                            >
                              <div className="icon">
                                <i className="icon-question" />
                              </div>
                              <p className="text-caption-1">Ask A Question</p>
                            </a>
                            <a
                              href="#share_social"
                              data-bs-toggle="modal"
                              className="tf-product-extra-icon"
                            >
                              <div className="icon">
                                <i className="icon-share" />
                              </div>
                              <p className="text-caption-1">Share</p>
                            </a>
                          </div>
                          <div className="tf-product-info-time">
                            <div className="icon">
                              <i className="icon-timer" />
                            </div>
                            <p className="text-caption-1">
                              Estimated Delivery:&nbsp;&nbsp;
                              <span>12-26 days</span>
                              (International), <span>3-6 days</span> (United
                              States)
                            </p>
                          </div>
                          <div className="tf-product-info-return">
                            <div className="icon">
                              <i className="icon-arrowClockwise" />
                            </div>
                            <p className="text-caption-1">
                              Return within <span>45 days</span> of purchase.
                              Duties &amp; taxes are non-refundable.
                            </p>
                          </div>
                          <div className="dropdown dropdown-store-location">
                            <div
                              className="dropdown-title dropdown-backdrop"
                              data-bs-toggle="dropdown"
                              aria-haspopup="true"
                            >
                              <div className="tf-product-info-view link">
                                <div className="icon">
                                  <i className="icon-map-pin" />
                                </div>
                                <span>View Store Information</span>
                              </div>
                            </div>
                            <div className="dropdown-menu dropdown-menu-end">
                              <div className="dropdown-content">
                                <div className="dropdown-content-heading">
                                  <h5>Store Location</h5>
                                  <i className="icon icon-close" />
                                </div>
                                <div className="line-bt" />
                                <div>
                                  <h6>Fashion MAYBACH</h6>
                                  <p>
                                    Pickup available. Usually ready in 24 hours
                                  </p>
                                </div>
                                <div>
                                  <p>766 Rosalinda Forges Suite 044,</p>
                                  <p>Gracielahaven, Oregon</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div> */}
                        {/* <ul className="tf-product-info-sku">
                          <li>
                            <p className="text-caption-1">SKU:</p>
                            <p className="text-caption-1 text-1">53453412</p>
                          </li>
                          <li>
                            <p className="text-caption-1">Vendor:</p>
                            <p className="text-caption-1 text-1">MAYBACH</p>
                          </li>
                          <li>
                            <p className="text-caption-1">Available:</p>
                            <p className="text-caption-1 text-1">Instock</p>
                          </li>
                          <li>
                            <p className="text-caption-1">Categories:</p>
                            <p className="text-caption-1">
                              <a href="#" className="text-1 link">
                                Clothes
                              </a>
                              ,
                              <a href="#" className="text-1 link">
                                women
                              </a>
                              ,
                              <a href="#" className="text-1 link">
                                T-shirt
                              </a>
                            </p>
                          </li>
                        </ul> */}
                        {/* <div className="tf-product-info-guranteed">
                          <div className="text-title">
                            Guranteed safe checkout:
                          </div>
                          <div className="tf-payment">
                            {pymtMethods?.slice(0, 5).map(
                              (m) =>
                                m.status && (
                                  <a
                                    key={m.id}
                                    href="#"
                                    className="px-2 text-info border"
                                  >
                                    {m.image ? (
                                      <Image
                                        alt={m.name || "image payment"}
                                        src={m.image}
                                        width={100}
                                        height={64}
                                      />
                                    ) : (
                                      <p>{m.name}</p>
                                    )}
                                  </a>
                                )
                            )}
                          </div>
                        </div> */}
                      </div>
                    </div>
                  </div>
                </div>
                {/* /tf-product-info-list */}
              </div>
            </div>
          </div>
          {/* <ProductStikyBottom /> */}
        </section>
      )}
    </>
  );
}
