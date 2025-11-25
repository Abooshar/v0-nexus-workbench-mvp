import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { token: string } }) {
  try {
    const { token } = params

    // Call backend API to verify share link
    const response = await fetch(`http://localhost:8000/share/${token}`)

    if (!response.ok) {
      return NextResponse.json({ error: "Invalid or expired share link" }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to verify share link: " + error.message }, { status: 500 })
  }
}
