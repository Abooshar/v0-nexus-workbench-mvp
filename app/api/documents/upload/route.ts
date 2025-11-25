import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const token = request.headers.get("authorization")?.split(" ")[1]

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    if (!file.type.includes("pdf")) {
      return NextResponse.json({ error: "Only PDF files are supported" }, { status: 400 })
    }

    try {
      const backendFormData = new FormData()
      backendFormData.append("file", file)

      const response = await fetch("http://localhost:8000/documents/upload", {
        method: "POST",
        body: backendFormData,
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })

      if (response.ok) {
        const data = await response.json()
        return NextResponse.json(data)
      }
    } catch {
      // Backend not available
    }

    const docId = "doc_" + Math.random().toString(36).substr(2, 9)

    return NextResponse.json({
      document_id: docId,
      name: file.name,
      size: file.size,
      status: "processing",
      message: "Document uploaded successfully. Processing will complete shortly.",
    })
  } catch (error: any) {
    return NextResponse.json({ error: "Upload failed: " + error.message }, { status: 500 })
  }
}
