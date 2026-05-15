"use server";

import { z } from "zod";
import { executeBaseAction } from "@/core/services/base-action";
import { ZnActionResult } from "@/core/types";
import { loginSchema } from "../schemas";
import { cookies } from "next/headers";

export async function loginAction(data: z.infer<typeof loginSchema>): Promise<ZnActionResult> {
  return executeBaseAction(loginSchema, data, async (validated) => {
    const apiUrl = process.env.API_URL;
    
    console.log(`[AuthAction] Attempting login for: ${validated.username} at ${apiUrl}/user/login`);

    const requestBody = {
      username: validated.username,
      password: validated.password,
    };

    console.log(`[AuthAction] Fetch body:`, JSON.stringify(requestBody));

    const response = await fetch(`${apiUrl}/user/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Invalid credentials or backend error");
    }

    const result = await response.json();

    // Set HttpOnly cookie for security
    const cookieStore = await cookies();
    cookieStore.set("auth_token", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    });

    return {
      user: result.user,
      token: result.token,
    };
  });
}
