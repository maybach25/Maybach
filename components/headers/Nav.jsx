'use client';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import apiClient from '@/services/apiClient';
import { toast } from 'react-toastify';

export default function Nav() {
  const t = useTranslations('nav');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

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
        // toast.error(
        //   error?.data?.message || "Failed to fetch categories"
        // );
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <>
      {/* Static About Link */}

      {loading ? (
        <div className="d-flex align-items-center justify-content-center position-fixed top-0 start-0 z-1001 w-100 vh-100 bg-white">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        categories.map((cat) => {
          if (!cat?.slug || !cat?.name) return null;

          return (
            <li key={cat.id} className="menu-item position-relative">
              <Link
                href={`/category/${cat.slug}?catName=${encodeURIComponent(
                  cat.name,
                )}`}
                className="item-link text-uppercase fs-sm letter-1 fw-medium text-nowrap"
              >
                {cat.name}
                {cat.children.length > 0 && (
                  <i className="icon icon-arrow-down" />
                )}
              </Link>

              {Array.isArray(cat.children) && cat.children.length > 0 && (
                <div
                  style={{ top: 66 }}
                  className="sub-menu mega-menu position-fixed start-0 w-100 rounded-0"
                >
                  <div className="container w-100">
                    <div className="row w-100">
                      {cat.children.map((child) => (
                        <div key={child.id} className="col-lg-2">
                          <div className="mega-menu-item">
                            <Link
                              href={`/category/${
                                child.slug
                              }?catName=${encodeURIComponent(child.name)}`}
                              className="menu-heading"
                            >
                              {child.name}
                            </Link>
                            <ul className="menu-list">
                              {child.children.map((c) => {
                                if (!c?.slug || !c?.name) return null;

                                return (
                                  <>
                                    <li key={c.id} className="menu-item-li">
                                      <Link
                                        href={`/category/${
                                          c.slug
                                        }?catName=${encodeURIComponent(
                                          c.name,
                                        )}`}
                                        className="menu-link-text"
                                      >
                                        {c.name}
                                      </Link>
                                    </li>
                                    <ul className="menu-list ps-3">
                                      {c.children.map((c2) => {
                                        if (!c2?.slug || !c2?.name) return null;

                                        return (
                                          <>
                                            <li
                                              key={c2.id}
                                              className="menu-item-li"
                                            >
                                              <Link
                                                href={`/category/${
                                                  c2.slug
                                                }?catName=${encodeURIComponent(
                                                  c2.name,
                                                )}`}
                                                className="menu-link-text"
                                              >
                                                {c2.name}
                                              </Link>
                                            </li>
                                          </>
                                        );
                                      })}
                                    </ul>
                                  </>
                                );
                              })}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </li>
          );
        })
      )}
    </>
  );
}
