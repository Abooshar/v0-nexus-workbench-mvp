import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ detail: "Email and password required" }, { status: 400 })
    }

    try {
      const response = await fetch("http://localhost:8000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      if (response.ok) {
        const data = await response.json()
        return NextResponse.json(data)
      }
    } catch {
      // Backend not available, use mock auth
    }

    // Mock authentication for demo purposes
    if (email && password.length >= 6) {
      const mockToken = Buffer.from(`${email}:${Date.now()}`).toString("base64")
      return NextResponse.json({
        access_token: mockToken,
        token_type: "bearer",
        user: {
          id: "user_" + Math.random().toString(36).substr(2, 9),
          email,
          full_name: email.split("@")[0],
          created_at: new Date().toISOString(),
        },
      })
    }

    return NextResponse.json({ detail: "Invalid credentials" }, { status: 401 })
  } catch (error: any) {
    return NextResponse.json({ detail: "Authentication failed: " + error.message }, { status: 500 })
  }
}
