import { type NextRequest, NextResponse } from "next/server"

const demoDocuments: Map<string, any[]> = new Map()

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.split(" ")[1]

    try {
      const response = await fetch("http://localhost:8000/documents", {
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

    const userDocs = demoDocuments.get(token || "demo") || []

    // Add sample documents if empty for demo
    if (userDocs.length === 0) {
      const sampleDocs = [
        {
          id: "doc_sample1",
          name: "AI Research Report 2024.pdf",
          size: 2457600,
          status: "completed",
          uploadedAt: new Date(Date.now() - 86400000).toISOString(),
        },
        {
          id: "doc_sample2",
          name: "Machine Learning Overview.pdf",
          size: 1843200,
          status: "completed",
          uploadedAt: new Date(Date.now() - 172800000).toISOString(),
        },
        {
          id: "doc_sample3",
          name: "Neural Networks Deep Dive.pdf",
          size: 3145728,
          status: "processing",
          uploadedAt: new Date().toISOString(),
        },
      ]
      return NextResponse.json({ documents: sampleDocs })
    }

    return NextResponse.json({ documents: userDocs })
  } catch (error: any) {
    return NextResponse.json({ error: "Request failed: " + error.message }, { status: 500 })
  }
}
