import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';

export function middleware(request) {
  const response = NextResponse.next();
  const cartToken = request.cookies.get('cart-token')?.value;

  if (!cartToken) {
    const newToken = uuidv4();
    response.cookies.set('cart-token', newToken, {
      path: '/',
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
  }

  return response;
}

export const config = {
  matcher: ['/', '/((?!_next|favicon.ico|api).*)'],
};
