import patients from "@/data/patients.json";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  await new Promise((resolve) => setTimeout(resolve, 600));

  const { searchParams } = new URL(request.url);
  if (searchParams.get("fail") === "true") {
    return NextResponse.json(
      { success: false, error: "Failed to fetch patients" },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true, data: patients });
}
