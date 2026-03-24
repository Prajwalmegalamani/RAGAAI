import analyticsData from "@/data/analytics.json";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const { searchParams } = new URL(request.url);
  if (searchParams.get("fail") === "true") {
    return NextResponse.json(
      { success: false, error: "Failed to fetch analytics data" },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true, data: analyticsData });
}
