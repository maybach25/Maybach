'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import LanguageSelect from '../common/LanguageSelect';
import { usePathname } from 'next/navigation';
import apiClient from '@/services/apiClient';
import { useTranslations } from 'next-intl';

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function MobileMenu() {
  const pathname = usePathname();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [menuHistory, setMenuHistory] = useState([]); // Stack to track menu navigation
  const t = useTranslations('MobileMenu');
  const [loadingItems, setLoadingItems] = useState({});
  const currentMenu = menuHistory[menuHistory.length - 1] || {
    items: categories,
    parent: null,
    level: 0,
  };
  const locale = localStorage.getItem('locale');

  const handleMenuToggle = async (menuItem) => {
    setLoadingItems((prev) => ({ ...prev, [menuItem.id]: true }));

    await delay(500);

    setLoadingItems((prev) => ({ ...prev, [menuItem.id]: false }));

    if (Array.isArray(menuItem.children) && menuItem.children.length > 0) {
      setMenuHistory([
        ...menuHistory,
        {
          items: menuItem.children,
          parent: menuItem,
          level: (currentMenu?.level || 0) + 1,
        },
      ]);
    }
  };

  const handleBackClick = () => {
    if (menuHistory.length > 0) {
      setMenuHistory(menuHistory.slice(0, -1));
    }
  };

  const renderMenuItems = (items) => {
    return items.map((item) => {
      if (!item?.slug || !item?.name) return null;

      const hasChildren =
        Array.isArray(item.children) && item.children.length > 0;
      const isLoading = loadingItems[item.id];

      return (
        <li key={item.id} className="nav-mb-item ps-4">
          <div className="d-flex justify-content-between align-items-center w-100">
            <Link
              href={`/category/${item.slug}?catName=${encodeURIComponent(
                item.name,
              )}`}
              className="mb-menu-link flex-grow-1"
            >
              {item.name}
            </Link>
            {hasChildren && (
              <button
                className="bg-transparent text-black rounded-2 py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  handleMenuToggle(item);
                }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <div
                    className="spinner-border spinner-border-sm"
                    role="status"
                  >
                    <span className="visually-hidden">{t('loading')}</span>
                  </div>
                ) : (
                  <i className="icon icon-arrow-down" />
                )}
              </button>
            )}
          </div>
        </li>
      );
    });
  };

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get('/home_categories');
        if (data.success && Array.isArray(data.data)) {
          setCategories(data.data);
        } else {
          setCategories([]);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="offcanvas offcanvas-start canvas-mb " id="mobileMenu">
      <span
        className="icon-close icon-close-popup"
        data-bs-dismiss="offcanvas"
        aria-label={t('close')}
      />
      <div className="mb-canvas-content">
        <div className="mb-body">
          <div className="mb-content-top">
            <ul className="nav-ul-mb" id="wrapper-menu-navigation">
              {loading ? (
                <div className="d-flex align-items-center justify-content-center position-fixed top-0 start-0 z-1001 w-100 vh-100 bg-white">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">{t('loading')}</span>
                  </div>
                </div>
              ) : (
                <>
                  {currentMenu.level > 0 && (
                    <div className="">
                      <li className="nav-mb-item nav-mb-back-item border-black border-top py-2">
                        {currentMenu.parent?.name}
                      </li>
                      <button
                        onClick={handleBackClick}
                        className="bg-transparent border-0 text-black fs-sm d-flex align-items-center"
                      >
                      {locale == 'ar'? <i className="icon icon-arrRight fs-sm"></i>  : <i className="icon icon-arrLeft fs-sm"></i>}
                        {t('back')}
                      </button>
                    </div>
                  )}
                  {renderMenuItems(currentMenu.items)}
                </>
              )}
            </ul>
          </div>
          <div className="mb-other-content">
            <div className="group-icon">
              <Link href={`/wish-list`} className="site-nav-icon">
                <svg
                  className="icon"
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20.8401 4.60987C20.3294 4.09888 19.7229 3.69352 19.0555 3.41696C18.388 3.14039 17.6726 2.99805 16.9501 2.99805C16.2276 2.99805 15.5122 3.14039 14.8448 3.41696C14.1773 3.69352 13.5709 4.09888 13.0601 4.60987L12.0001 5.66987L10.9401 4.60987C9.90843 3.57818 8.50915 2.99858 7.05012 2.99858C5.59109 2.99858 4.19181 3.57818 3.16012 4.60987C2.12843 5.64156 1.54883 7.04084 1.54883 8.49987C1.54883 9.95891 2.12843 11.3582 3.16012 12.3899L4.22012 13.4499L12.0001 21.2299L19.7801 13.4499L20.8401 12.3899C21.3511 11.8791 21.7565 11.2727 22.033 10.6052C22.3096 9.93777 22.4519 9.22236 22.4519 8.49987C22.4519 7.77738 22.3096 7.06198 22.033 6.39452C21.7565 5.72706 21.3511 5.12063 20.8401 4.60987V4.60987Z"
                    stroke="#181818"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t('wishlist')}
              </Link>
              <Link href={`/login`} className="site-nav-icon">
                <svg
                  className="icon"
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21"
                    stroke="#181818"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z"
                    stroke="#181818"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t('login')}
              </Link>
            </div>
            <div className="mb-notice">
              <Link href={`/store-locator`} className="text-need">
                {t('needHelp')}
              </Link>
            </div>
            <div className="mb-contact">
              <p className="text-caption-1">{t('address')}</p>
              <Link
                href={`/store-locator`}
                className="tf-btn-default text-btn-uppercase"
              >
                {t('getDirections')}
                <i className="icon-arrowUpRight" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mb-bottom">
          <div className="bottom-bar-language">
            <div className="tf-languages">
              <LanguageSelect
                type={'mobile'}
                parentClassName="image-select center style-default type-languages"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
