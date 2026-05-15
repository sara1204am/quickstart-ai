import { z } from "zod";
import { ZnActionResult } from "@/core/types";

export async function executeBaseAction<T extends z.ZodType<any, any>, R>(
  schema: T,
  data: z.infer<T>,
  handler: (validatedData: z.infer<T>) => Promise<R>
): Promise<ZnActionResult<R>> {
  const validation = schema.safeParse(data);

  if (!validation.success) {
    return {
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid input data",
        details: validation.error.format(),
      },
      metadata: {
        timestamp: new Date().toISOString(),
        requestId: Math.random().toString(36).substring(7),
      },
    };
  }

  try {
    const result = await handler(validation.data);
    return {
      success: true,
      data: result,
      metadata: {
        timestamp: new Date().toISOString(),
        requestId: Math.random().toString(36).substring(7),
      },
    };
  } catch (error: any) {
    return {
      success: false,
      error: {
        code: "ACTION_ERROR",
        message: error.message || "An unexpected error occurred",
      },
      metadata: {
        timestamp: new Date().toISOString(),
        requestId: Math.random().toString(36).substring(7),
      },
    };
  }
}
