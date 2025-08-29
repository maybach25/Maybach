'use client';

import LayoutHandler from './LayoutHandler';
import Sorting from './Sorting';
import Listview from './Listview';
import GridView from './GridView';
import { useCallback, useEffect, useReducer, useState } from 'react';
import FilterModal from './FilterModal';
import { initialState, reducer } from '@/reducer/filterReducer';
import FilterMeta from './FilterMeta';
import apiClient from '@/services/apiClient';
import { toast } from 'react-toastify';
import { useContextElement } from '@/context/Context';
import debounce from 'lodash.debounce';
import { useTranslations } from 'next-intl';

export default function Products1({ parentClass = 'flat-spacing' }) {
  const t = useTranslations('products');
  const [activeLayout, setActiveLayout] = useState(4);
  const [state, dispatch] = useReducer(reducer, initialState);
  const [productMain, setProductMain] = useState([]);
  const {
    price,
    availability,
    color,
    size,
    brands,
    filtered,
    sortingOption,
    sorted,
    activeFilterOnSale,
    currentPage,
    itemPerPage,
  } = state;
  const [loading, setLoading] = useState(false);
  const { setCartProducts } = useContextElement();

  const transformProductData = (apiProducts) => {
    return apiProducts.map((product) => ({
      id: product.id,
      slug: product.slug,
      title: product.name,
      price: product.price,
      quantity: product.quantity,
      in_cart: product.in_cart,
      imgSrc: product.image,
      imgHover: product.image,
      isOnSale: false,
      filterBrands: ['Maybach'],
      inStock: true,
      filterColor:
        product.product_variants
          .find((v) => v.name === 'Colors')
          ?.options.map((opt) => opt.name) || [],
      filterSizes:
        product.product_variants
          .find((v) => v.name === 'Size')
          ?.options.map((opt) => opt.name) || [],
      colors: product.product_variants.filter((o) => o.is_color == true),
      sizes: product.product_variants.filter((o) => o.is_color == false),
      description: product.description,
      summary: product.summary,
    }));
  };

  const transformProductDataInCart = (apiProducts) => {
    return apiProducts.map((product) => ({
      id: product.id,
      product_id: product.attributes.product.id,
      title: product.name,
      price: product.price,
      imgSrc: product.attributes.image,
      quantity: product.quantity,
      color: product.attributes.options.filter((o) => o.is_color == true),
      size: product.attributes.options.filter((o) => o.is_color == false),
    }));
  };

  const allProps = {
    ...state,
    setPrice: (value) => dispatch({ type: 'SET_PRICE', payload: value }),
    setSize: (value) => dispatch({ type: 'SET_SIZE', payload: value }),
    setColor: (value) => dispatch({ type: 'SET_COLOR', payload: value }),
    setSortingOption: (value) =>
      dispatch({ type: 'SET_SORTED', payload: value }),

    setAvailability: (value) => {
      value == availability
        ? dispatch({ type: 'SET_AVAILABILITY', payload: 'All' })
        : dispatch({ type: 'SET_AVAILABILITY', payload: value });
    },
    clearFilter: () => {
      dispatch({ type: 'CLEAR_FILTER' });
    },
  };

  const fetchFilteredProducts = useCallback(
    debounce(async (filters) => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        params.append('min_price', filters.price[0]);
        params.append('max_price', filters.price[1]);
        if (filters.sorted.value == 'default') {
          params.delete('sort_by');
          params.delete('sort_order');
        } else {
          params.append('sort_by', filters.sorted.value);
          params.append('sort_order', filters.sorted.order);
        }

        if (filters.size.length) {
          params.append(`options[${filters.size[0]}]`, filters.size[1]);
        }

        if (filters.color.length) {
          params.append(`options[${filters.color[0]}]`, filters.color[1]);
        }

        if (filters.availability.value) {
          params.append('availability', filters.availability.value);
        } else {
          params.append('availability', filters.availability);
        }

        const { data } = await apiClient.get(`/products?${params.toString()}`);
        if (data.success) {
          const transformedProducts = transformProductData(data.data);
          setProductMain(transformedProducts);
          dispatch({ type: 'SET_FILTERED', payload: transformedProducts });
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        toast.error(error?.response?.data.message || error?.data.message);
      } finally {
        setLoading(false);
      }
    }, 500),
    [t],
  );

  useEffect(() => {
    fetchFilteredProducts({
      price,
      availability,
      color,
      size,
      brands,
      activeFilterOnSale,
      sorted,
    });
  }, [price, availability, color, size, sorted]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get(`/products`);
        if (data.success) {
          const transformedProducts = transformProductData(data.data);
          setProductMain(transformedProducts);
          dispatch({ type: 'SET_FILTERED', payload: transformedProducts });
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        toast.error(error?.response?.data.message || error?.data.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [t]);

  useEffect(() => {
    const fetchProductsInCart = async () => {
      try {
        const { data } = await apiClient.get('/cart');
        if (data.success) {
          const transformedProducts = transformProductDataInCart(
            data.data.items,
          );
          setCartProducts(transformedProducts);
        }
      } catch (error) {
        console.error('Error fetching cart:', error);
        toast.error(error?.response?.data.message || error?.data.message);
      }
    };
    fetchProductsInCart();
  }, [t, setCartProducts]);

  return (
    <>
      {loading ? (
        <div className="d-flex justify-content-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">{t('filters.loading')}</span>
          </div>
        </div>
      ) : (
        <>
          <section className={parentClass}>
            <div className="container">
              <div className="tf-shop-control">
                {productMain.length > 0 ? (
                  <div className="tf-control-filter">
                    <a
                      href="#filterShop"
                      data-bs-toggle="offcanvas"
                      aria-controls="filterShop"
                      className="tf-btn-filter"
                    >
                      <span className="icon icon-filter" />
                      <span className="text">{t('filters.title')}</span>
                    </a>
                  </div>
                ) : color.length > 0 || size.length > 0 ? (
                  <div className="tf-control-filter">
                    <a
                      href="#filterShop"
                      data-bs-toggle="offcanvas"
                      aria-controls="filterShop"
                      className="tf-btn-filter"
                    >
                      <span className="icon icon-filter" />
                      <span className="text">{t('filters.title')}</span>
                    </a>
                  </div>
                ) : (
                  ''
                )}
                {productMain.length > 0 && (
                  <ul className="tf-control-layout">
                    <LayoutHandler
                      setActiveLayout={setActiveLayout}
                      activeLayout={activeLayout}
                    />
                  </ul>
                )}
                <div className="tf-control-sorting">
                  <p className="d-none d-lg-block text-caption-1">
                    {t('filters.sortBy')}
                  </p>
                  <Sorting allProps={allProps} />
                </div>
              </div>
              <div className="wrapper-control-shop">
                <FilterMeta
                  productLength={productMain.length}
                  allProps={allProps}
                />

                {activeLayout == 1 ? (
                  <div className="tf-list-layout wrapper-shop" id="listLayout">
                    <Listview products={productMain} />
                  </div>
                ) : (
                  <div
                    className={`tf-grid-layout wrapper-shop tf-col-${activeLayout}`}
                    id="gridLayout"
                  >
                    <GridView
                      activeLayout={activeLayout}
                      products={productMain}
                    />
                  </div>
                )}
              </div>
            </div>
          </section>
        </>
      )}
      <FilterModal allProps={allProps} productMain={productMain} />
    </>
  );
}
