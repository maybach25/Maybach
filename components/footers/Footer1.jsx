'use client';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import CurrencySelect from '../common/CurrencySelect';
import LanguageSelect from '../common/LanguageSelect';
import ToolbarBottom from '../headers/ToolbarBottom';
import ScrollTop from '../common/ScrollTop';
import { footerLinks } from '@/data/footerLinks';
import axios from 'axios';
import apiClient from '@/services/apiClient';
import { toast } from 'react-toastify';
import { useTranslations } from 'next-intl';

export default function Footer1({
  border = true,
  dark = false,
  hasPaddingBottom = false,
}) {
  const t = useTranslations('footer');
  const [showMessage, setShowMessage] = useState(false);
  const locale =
    typeof window !== 'undefined' ? localStorage.getItem('locale') : 'en';
  const dir = locale == 'ar' ? 'rtl' : 'ltr';
  const [loadingSend, setLoadingSend] = useState(false);
  const [loadingSoIMd, setLoadingSoMd] = useState(false);
  const [socialLinks, setSocialLinks] = useState([]);

  const sendEmail = async (e) => {
    setLoadingSend(true);
    e.preventDefault();
    const email = e.target.email.value;
    const formState = { email };

    try {
      const { data } = await apiClient.post('/newsletter/subcribe', formState);
      if (data.success) {
        toast.success(data.message);
        e.target.reset();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error(error?.data?.message);
      e.target.reset();
    } finally {
      setLoadingSend(false);
    }
  };

  useEffect(() => {
    const headings = document.querySelectorAll('.footer-heading-mobile');

    const toggleOpen = (event) => {
      const parent = event.target.closest('.footer-col-block');
      const content = parent.querySelector('.tf-collapse-content');

      if (parent.classList.contains('open')) {
        parent.classList.remove('open');
        content.style.height = '0px';
      } else {
        parent.classList.add('open');
        content.style.height = content.scrollHeight + 10 + 'px';
      }
    };

    headings.forEach((heading) => {
      heading.addEventListener('click', toggleOpen);
    });

    return () => {
      headings.forEach((heading) => {
        heading.removeEventListener('click', toggleOpen);
      });
    };
  }, []);

  useEffect(() => {
    const fetchSocialMedia = async () => {
      setLoadingSoMd(true);
      try {
        const { data } = await apiClient.get('/social-media');
        if (data.success && Array.isArray(data.data)) {
          setSocialLinks(data.data);
        }
      } catch (error) {
        console.error('Error fetching social media:', error);
        // toast.error(error?.data?.message);
      } finally {
        setLoadingSoMd(false);
      }
    };

    fetchSocialMedia();
  }, [t]);

  return (
    <>
      <footer
        dir={dir}
        id="footer"
        className={`footer ${dark ? 'bg-main' : ''} ${
          hasPaddingBottom ? 'has-pb' : ''
        }`}
      >
        <div className={`footer-wrap ${!border ? 'border-0' : ''}`}>
          <div className="footer-body">
            <div className="container">
              <div className="row">
                <div className="col-lg-4">
                  <div className="footer-infor">
                    <div className="footer-logo">
                      <Link
                        href="/"
                        style={{ width: '100px', display: 'inline-block' }}
                        className="footer-logo-link"
                      >
                        <Image
                          alt=""
                          src={
                            dark
                              ? '/images/logo/logo-white.png'
                              : '/images/logo/logo.png'
                          }
                          width={127}
                          height={24}
                          style={{ width: 'auto', height: 'auto' }}
                        />
                      </Link>
                    </div>
                    <div className="footer-address">
                      <p>{t('address.headOffice')}</p>
                      <Link
                        href={`/contact-us`}
                        className={`tf-btn-default fw-6 ${
                          dark ? 'style-white' : ''
                        }`}
                      >
                        {t('address.getDirection')}
                        <i className="icon-arrowUpRight" />
                      </Link>
                    </div>
                    <ul className="footer-info">
                      <li>
                        <i className="icon-mail" />
                        <p>{t('address.email')}</p>
                      </li>
                      <li>
                        <i className="icon-phone" />
                        <p>{t('address.landline')}</p>
                        <p>{t('address.landlineNumber')}</p>
                      </li>
                      <li>
                        <i className="icon-phone" />
                        <p>{t('address.whatsapp')}</p>
                        <p>{t('address.whatsappNumber')}</p>
                      </li>
                    </ul>

                    <ul
                      className={`tf-social-icon ${dark ? 'style-white' : ''}`}
                    >
                      {socialLinks.map((link, index) => (
                        <li key={index}>
                          <a
                            href={link.link ?? '/'}
                            className={`social-${link.name}`}
                          >
                            <i
                              className={`icon icon-${
                                link.icon == 'facebook-f'
                                  ? 'fb'
                                  : link.icon == 'twitter'
                                  ? 'x'
                                  : link.icon
                              }`}
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="footer-menu">
                    {footerLinks.map((section, sectionIndex) => (
                      <div className="footer-col-block" key={sectionIndex}>
                        <div className="footer-heading text-button footer-heading-mobile">
                          {t(`footer_links_label.${section.heading}`)}
                        </div>
                        <div className="tf-collapse-content">
                          <ul className="footer-menu-list">
                            {section.items.map((item, itemIndex) => (
                              <li className="text-caption-1" key={itemIndex}>
                                {item.isLink ? (
                                  <Link
                                    // href={item.href ?? "/"}
                                    href={
                                      `/pages/${item.id}-` +
                                      t(`footer_links_label.${item.label}`)
                                    }
                                    className="footer-menu_item"
                                  >
                                    {t(`footer_links_label.${item.label}`)}
                                  </Link>
                                ) : (
                                  <Link
                                    href={`${item.href}`}
                                    className="footer-menu_item"
                                  >
                                    {t(`footer_links_label.${item.label}`)}
                                  </Link>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="footer-col-block">
                    <div className="footer-heading text-button footer-heading-mobile">
                      {t('newsletter.title')}
                    </div>
                    <div className="tf-collapse-content">
                      <div className="footer-newsletter">
                        <p className="text-caption-1">
                          {t('newsletter.description')}
                        </p>
                        <form
                          onSubmit={sendEmail}
                          className={`form-newsletter subscribe-form ${
                            dark ? 'style-black' : ''
                          }`}
                        >
                          <div className="subscribe-content">
                            <fieldset className="email">
                              <input
                                type="email"
                                name="email"
                                className="subscribe-email"
                                placeholder={t('newsletter.placeholder')}
                                tabIndex={0}
                                aria-required="true"
                                required
                              />
                            </fieldset>
                            <div className="button-submit">
                              {loadingSend ? (
                                <button
                                  className="subscribe-button"
                                  type="submit"
                                >
                                  <div className="w-50px d-flex justify-content-center bg-white border border-2 border-black py-2 rounded-3">
                                    <div
                                      className="spinner-border text-black"
                                      role="status"
                                    />
                                  </div>
                                </button>
                              ) : (
                                <button
                                  className="subscribe-button"
                                  type="submit"
                                >
                                  <i className="icon icon-arrowUpRight" />
                                </button>
                              )}
                            </div>
                          </div>
                          <div className="subscribe-msg" />
                        </form>
                        <div className="tf-cart-checkbox">
                          <div className="tf-checkbox-wrapp">
                            <input
                              className=""
                              type="checkbox"
                              id="footer-Form_agree"
                              name="agree_checkbox"
                            />
                            <div>
                              <i className="icon-check" />
                            </div>
                          </div>
                          <label
                            className="text-caption-1"
                            htmlFor="footer-Form_agree"
                          >
                            {t('newsletter.terms')}{' '}
                            <Link className="fw-6 link" href={`/term-of-use`}>
                              {t('newsletter.termsLink')}
                            </Link>{' '}
                            {/* {t("newsletter.and")}{" "}
                            <Link
                              className="fw-6 link"
                              href={`/privacy-policy`}
                            >
                              {t("newsletter.privacyLink")}
                            </Link>
                            . */}
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="container">
              <div className="row">
                <div className="col-12">
                  <div className="footer-bottom-wrap">
                    <div className=" mx-auto">
                      <p className="text-caption-1">
                        {t('newsletter.copyright', {
                          year: 2025,
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <ScrollTop hasPaddingBottom={hasPaddingBottom} />
      {/* <ToolbarBottom /> */}
    </>
  );
}
