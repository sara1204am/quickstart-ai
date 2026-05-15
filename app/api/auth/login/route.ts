import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { loginSchema } from "@/features/auth/schemas";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate with Zod
    const validation = loginSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: "Invalid input data", details: validation.error.format() },
        { status: 400 }
      );
    }

    const { username, password } = validation.data;
    const apiUrl = process.env.API_URL;

    console.log(`[API Login] Attempting login for: ${username}`);

    const response = await fetch(`${apiUrl}/user/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { message: errorData.message || "Invalid credentials" },
        { status: response.status }
      );
    }

    const result = await response.json();

    // Set HttpOnly cookie
    const cookieStore = await cookies();
    cookieStore.set("auth_token", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return NextResponse.json({
      success: true,
      user: result.user,
      token: result.token
    });

  } catch (error: any) {
    console.error("[API Login Error]", error);
    return NextResponse.json(
      { message: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
