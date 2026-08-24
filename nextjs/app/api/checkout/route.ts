import { NextResponse } from "next/server";
import { createOrder } from "@/lib/checkout/service";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_ITEM",
        message: "Invalid request body.",
      },
      { status: 400 },
    );
  }

  const result = await createOrder(payload);
  return NextResponse.json(result, { status: result.ok ? 201 : 400 });
}
