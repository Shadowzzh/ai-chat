import { auth } from "@/server/auth";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export default auth((req) => {
	const isLoggedIn = !!req.auth;
	console.log("🚀 ~ req.auth:", req.auth);

	const isOnMainRoute = req.nextUrl.pathname.startsWith("/(main)");
	const isOnRoot = req.nextUrl.pathname === "/";

	const isOnLogin = req.nextUrl.pathname === "/login";

	// 如果访问根路径或者主应用路由但未登录，重定向到登录页
	if ((isOnMainRoute || isOnRoot) && !isLoggedIn) {
		return NextResponse.redirect(new URL("/login", req.nextUrl.origin));
	}

	// 如果已登录但访问登录页，重定向到主应用
	if (isOnLogin && isLoggedIn) {
		return NextResponse.redirect(new URL("/", req.nextUrl.origin));
	}

	return NextResponse.next();
});

// 定义了哪些路径会触发 middleware
export const config = { matcher: ["/", "/(main)/(.*)", "/login"] };
