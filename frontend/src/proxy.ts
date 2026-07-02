import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const AUTH_PATHS = ["/login", "/register"];

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const hasSession = request.cookies.has("accessToken");
    const isAuthPath = AUTH_PATHS.includes(pathname);

    if (!hasSession && !isAuthPath) {
        return NextResponse.redirect(new URL("/login", request.url));
    }
    if (hasSession && isAuthPath) {
        return NextResponse.redirect(new URL("/rooms", request.url));
    }
}

export const config = {
    matcher: ["/", "/rooms/:path*", "/login", "/register"],
};
