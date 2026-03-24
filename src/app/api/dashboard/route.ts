import dashboardData from "@/data/dashboard.json";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const { searchParams } = new URL(request.url);
  if (searchParams.get("fail") === "true") {
    return NextResponse.json(
      { success: false, error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true, data: dashboardData });
}
