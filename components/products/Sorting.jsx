'use client';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

export default function Sorting({ allProps }) {
  const t = useTranslations('sorting');
  const locale =
    typeof window !== 'undefined' ? localStorage.getItem('locale') : 'en';
  const isRTL = locale === 'ar';
  const [selected, setSelected] = useState(
    allProps.sorted || {
      optionName: t('default'),
      value: 'default',
      order: '',
    },
  );

  const filterOptions = [
    { optionName: t('default'), value: '' },
    { optionName: t('titleAsc'), value: 'name', order: 'asc' },
    { optionName: t('titleDesc'), value: 'name', order: 'desc' },
    { optionName: t('priceAsc'), value: 'price', order: 'asc' },
    { optionName: t('priceDesc'), value: 'price', order: 'desc' },
  ];

  return (
    <div
      className="tf-dropdown-sort"
      data-bs-toggle="dropdown"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="btn-select">
        <span className="text-sort-value">{selected.optionName}</span>
        <span
          className={`icon ${
            isRTL ? 'icon-arrow-down-rtl' : 'icon-arrow-down'
          }`}
        />
      </div>
      <div className="dropdown-menu">
        {filterOptions.map((option, i) => (
          <div
            onClick={() => {
              allProps.setSortingOption(option), setSelected(option);
            }}
            key={i}
            className={`select-item ${
              allProps.sortingOption.optionName === option.optionName
                ? 'active'
                : ''
            }`}
          >
            <span className="text-value-item">{option.optionName}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
