// app/page.js (Home Page - SSR with cart-token from cookies)
import { cookies } from 'next/headers';
import NewHeader from '@/components/headers/newHeader/NewHeader';
import Hero1 from '@/components/homes/jewelry-01/Hero1';
import Shopping from '@/components/homes/jewelry-01/Shopping';
import Video from '@/components/homes/jewelry-01/Video';
import Timeless from '@/components/homes/jewelry-01/Timeless';
import Exclusive from '@/components/homes/jewelry-01/Exclusive';
import MoreProducts from '@/components/homes/jewelry-01/MoreProducts';
import Footer1 from '@/components/footers/Footer1';
import apiClient from '@/services/apiClient';
import Header1 from '@/components/headers/Header1';

export const metadata = {
  title: 'Home || Maypach - Modern Accessories eCommerce',
  description:
    'Maypach by Nizk - A modern, stylish eCommerce website for accessories and more.',
};

export default async function HomeJeweleryPage1() {
  const cookieStore = await cookies();
  const cartToken = cookieStore.get('cart-token')?.value || '';
  const cookieLocale = cookieStore.get('NEXT_LOCALE')?.value;

  let allSections = {};
  try {
    const res = await apiClient.get('/home', {
      headers: {
        'cart-token': cartToken,
        lang: cookieLocale,
      },
    });
    const { sections } = res.data.data;
    for (const section of sections) {
      allSections[section.type] = section;
    }
  } catch (error) {
    console.log('🚀 Sending cart-token:', cartToken);

    console.error('Error fetching home data:', error);
  }

  return (
    <>
      {/* <NewHeader /> */}
      <Header1 />
      <Hero1 sliders={allSections['sliders']} />
      <Shopping data={allSections['category_products']} />
      <Video data={allSections['video']} />
      <Timeless data={allSections['products']} />
      <Exclusive data={allSections['image']} />
      <MoreProducts data={allSections['categories']} />
      <Footer1 />
    </>
  );
}
