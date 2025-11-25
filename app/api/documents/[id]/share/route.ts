import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const token = request.headers.get("authorization")?.split(" ")[1]
    const { id } = params

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Generate share token
    const share_token = `share_${id}_${Date.now()}`

    return NextResponse.json({
      status: "success",
      share_token,
      expires_in: "7 days",
    })
  } catch (error: any) {
    return NextResponse.json({ error: "Share failed: " + error.message }, { status: 500 })
  }
}
