import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(req: NextRequest) {
    const token = req.cookies.get("next-auth.session-token") || req.cookies.get("__Secure-next-auth.session-token")
    const { pathname } = req.nextUrl

    // Allow internal NextAuth API routes and public assets
    if (
        pathname.startsWith("/api/auth") ||
        pathname.startsWith("/_next") ||
        pathname.startsWith("/favicon.ico") ||
        pathname === "/login" ||
        pathname === "/register" ||
        pathname === "/"
    ) {
        return NextResponse.next()
    }

    // Redirect to login if no token and trying to access protected routes
    if (!token) {
        return NextResponse.redirect(new URL("/login", req.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico).*)"]
}
