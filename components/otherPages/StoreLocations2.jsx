'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import apiClient from '@/services/apiClient';
import { useTranslations } from 'next-intl';
import { toast } from 'react-toastify';

export default function StoreLocations2() {
  const t = useTranslations('storeLocations');
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBranches = async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get(`/branches`);
        if (data.success) {
          setBranches(data.data);
        }
      } catch (error) {
        console.error('Error fetching branches:', error);
        toast.error(error?.response?.data?.message || t('errors.fetchFailed'));
      } finally {
        setLoading(false);
      }
    };
    fetchBranches();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <section className="flat-spacing">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="flat-animate-tab">
              <ul className="tf-store-list style-row" role="tablist">
                {branches?.map((b, i) => (
                  <li key={b.id} className="nav-tab-item" role="presentation">
                    <a
                      href={`#${b.id}`}
                      className={`tf-store-item h-100 ${i === 0 && 'active'}`}
                      data-bs-toggle="tab"
                    >
                      <h6 className="tf-store-title fs-6">{b.name}</h6>
                      <div className="tf-store-info">
                        <p className="fs-sm">
                          <b>{t('contact.phone')}</b>: {b.mobile}
                        </p>
                        <p className="fs-sm">
                          <b>{t('contact.email')}</b>: {b.email}
                        </p>
                        <p className="fs-sm">
                          <b>{t('contact.whatsapp')}</b>: {b.whatsapp}
                        </p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="tab-content">
                {branches?.map((b, i) => (
                  <div
                    key={b.id}
                    className={`tab-pane ${i === 0 ? 'active show' : ''}`}
                    id={b.id}
                    role="tabpanel"
                  >
                    <div className="wg-card-store align-items-center tf-grid-layout md-col-2 gap-0">
                      <div className="card-store-img">
                        {
                        // b?.image ? (
                          <Image
                            className="lazyload"
                            data-src={
                              b?.image ?? '/images/section/default_store.jpg'
                            }
                            src={
                              b?.image ?? '/images/section/default_store.jpg'
                            }
                            alt={b.name}
                            width={1290}
                            height={880}
                            priority={i === 0}
                          />
                        // ) : (
                        //   <iframe
                        //     src={b?.location}
                        //     width={600}
                        //     height={450}
                        //     style={{ border: 0, width: '100%' }}
                        //     allowFullScreen=""
                        //     loading="lazy"
                        //   />
                        // )
                        }
                      </div>
                      <div className="card-store-info">
                        <h4 className="card-store-heading">{b.name}</h4>
                        <ul>
                          <li>
                            <h6 className="mb_8">{t('contact.email')}:</h6>
                            <p className="text-secondary">{b.email}</p>
                          </li>
                          <li>
                            <h6 className="mb_8">{t('contact.phone')}:</h6>
                            <p className="text-secondary">{b.mobile}</p>
                          </li>
                          <li>
                            <h6 className="mb_8">{t('contact.whatsapp')}:</h6>
                            <p className="text-secondary">{b.whatsapp}</p>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
