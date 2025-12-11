import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;

    // Check if the path starts with /admin
    if (path.startsWith('/admin')) {
        const token = request.cookies.get('token')?.value;

        if (!token) {
            // Redirect to login page if no token is found
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: '/admin/:path*',
};
