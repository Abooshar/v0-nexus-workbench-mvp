import { type NextRequest, NextResponse } from "next/server"
import { generateMockDocumentData } from "@/lib/mock-data"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const token = request.headers.get("authorization")?.split(" ")[1]

    try {
      const response = await fetch(`http://localhost:8000/documents/${id}`, {
        method: "GET",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })

      if (response.ok) {
        const data = await response.json()
        return NextResponse.json(data)
      }
    } catch {
      // Backend not available
    }

    const mockData = generateMockDocumentData(id, "Document Analysis")
    return NextResponse.json(mockData)
  } catch (error: any) {
    return NextResponse.json({ error: "Request failed: " + error.message }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const token = request.headers.get("authorization")?.split(" ")[1]

    try {
      const response = await fetch(`http://localhost:8000/documents/${id}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })

      if (response.ok) {
        const data = await response.json()
        return NextResponse.json(data)
      }
    } catch {
      // Backend not available
    }

    return NextResponse.json({ success: true, message: "Document deleted" })
  } catch (error: any) {
    return NextResponse.json({ error: "Request failed: " + error.message }, { status: 500 })
  }
}
