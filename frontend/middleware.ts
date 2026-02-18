import { NextResponse, NextRequest } from "next/server";
import { jwtVerify } from "jose";

export const middleware = async (request: NextRequest) => {
  const accessToken = request.cookies.get("access")?.value;
  const refreshToken = request.cookies.get("refresh")?.value;
  const { pathname } = request.nextUrl;

  // Define public paths (Login, Register, etc.)
  const isAuthPage = pathname.startsWith("/auth");
  const isProtectedPage = pathname.startsWith("/chat");

  if (isProtectedPage) {
    if (!refreshToken)
		return NextResponse.redirect(new URL('/auth', request.url));
	if (!accessToken)
		return NextResponse.next();

	try {
    	const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    	const { payload } = await jwtVerify(accessToken, secret);
		console.log('payload', payload);
	} catch (err) {
		console.error('JWT Verification Failed:', err);
		return NextResponse.redirect(new URL('/auth', request.url));
	}
  }

  if (isAuthPage && accessToken) {
	try {
    	const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    	const { payload } = await jwtVerify(accessToken, secret);
		console.log('payload', payload);
		return NextResponse.redirect(new URL('/chat', request.url));
	} catch (err) {
		console.error('JWT Verification Failed:', err);
		return NextResponse.next();
	}
  }
};

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
