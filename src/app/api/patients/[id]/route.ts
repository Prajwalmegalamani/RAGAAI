import patients from "@/data/patients.json";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const { id } = await params;

  const { searchParams } = new URL(request.url);
  if (searchParams.get("fail") === "true") {
    return NextResponse.json(
      { success: false, error: "Failed to fetch patient" },
      { status: 500 }
    );
  }

  const patient = patients.find((p) => p.id === id);
  if (!patient) {
    return NextResponse.json(
      { success: false, error: "Patient not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: patient });
}
