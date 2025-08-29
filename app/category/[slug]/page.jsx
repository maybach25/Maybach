import Footer1 from '@/components/footers/Footer1';
import Link from 'next/link';
import NewHeader from '@/components/headers/newHeader/NewHeader';
import { getTranslations } from 'next-intl/server';
import { cookies } from 'next/headers';
import ProductsCategories from '@/components/products/ProductsCategories';

export default async function CategoryPage({ params, searchParams }) {
  const t = await getTranslations('categoryPage');

  // ✅ Correct usage: await cookies() before using `.get`
  const cookieStore = await cookies();
  const locale = cookieStore.get('NEXT_LOCALE')?.value || 'en';
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  // ✅ Correct usage: don't await a property of params
  const slug = decodeURIComponent(params.slug);
  const displayName = searchParams.catName;

  return (
    <>
      <NewHeader />

      <div
        dir={dir}
        className="page-title"
        style={{
          backgroundImage: 'url(/images/section/page-title.jpg)',
          paddingTop: 150,
        }}
      >
        <div className="container-full">
          <div className="row">
            <div className="col-12">
              <h3 className="heading text-center">{displayName}</h3>
              <ul className="breadcrumbs d-flex align-items-center justify-content-center">
                <li>
                  <Link className="link" href={`/`}>
                    {t('breadcrumbs.home')}
                  </Link>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>{displayName}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <ProductsCategories slug={slug} />

      <Footer1 />
    </>
  );
}
