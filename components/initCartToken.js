'use client';

import { useEffect } from 'react';
import { generateUUID } from '../utils/uuid';

export default function InitCartTokenClient() {
  useEffect(() => {
    const existingLocal = localStorage.getItem('cartToken');
    const cookieToken = document.cookie
      .split('; ')
      .find((row) => row.startsWith('cart-token='))
      ?.split('=')[1];

    if (!existingLocal) {
      const token = cookieToken || generateUUID();
      localStorage.setItem('cartToken', token);
    }

    // Ensure cookie is written (always)
    const finalToken = localStorage.getItem('cartToken');
    document.cookie = `cart-token=${finalToken}; path=/; max-age=2592000`; // 30 days
  }, []);

  return null;
}
