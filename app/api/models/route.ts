import { NextResponse } from "next/server";

import { getKiloSnapshot } from "@/lib/kilo-snapshot";
import type { KiloErrorResponse } from "@/lib/model-types";

export const dynamic = "force-static";

const JSON_HEADERS = {
  "Cache-Control": "no-store",
} satisfies HeadersInit;

const buildErrorResponse = (requestId: string): { body: KiloErrorResponse; status: number } => {
  const timestamp = new Date().toISOString();

  return {
    status: 500,
    body: {
      error: {
        code: "SNAPSHOT_UNAVAILABLE",
        message: "Unable to load the generated Kilo snapshot right now.",
      },
      meta: {
        requestId,
        timestamp,
      },
    },
  };
};

export async function GET() {
  const requestId = crypto.randomUUID();

  const response = getKiloSnapshot();

  if (response) {
    return NextResponse.json(response, {
      status: 200,
      headers: JSON_HEADERS,
    });
  }

  const safeError = buildErrorResponse(requestId);

  return NextResponse.json(safeError.body, {
    status: safeError.status,
    headers: JSON_HEADERS,
  });
}
