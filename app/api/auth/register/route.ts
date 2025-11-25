import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password, full_name } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ detail: "Email and password required" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ detail: "Password must be at least 6 characters" }, { status: 400 })
    }

    try {
      const response = await fetch("http://localhost:8000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, full_name }),
      })

      if (response.ok) {
        const data = await response.json()
        return NextResponse.json(data)
      }
    } catch {
      // Backend not available, use mock registration
    }

    // Mock registration for demo
    const mockToken = Buffer.from(`${email}:${Date.now()}`).toString("base64")
    return NextResponse.json({
      access_token: mockToken,
      token_type: "bearer",
      user: {
        id: "user_" + Math.random().toString(36).substr(2, 9),
        email,
        full_name: full_name || email.split("@")[0],
        created_at: new Date().toISOString(),
      },
    })
  } catch (error: any) {
    return NextResponse.json({ detail: "Registration failed: " + error.message }, { status: 500 })
  }
}
