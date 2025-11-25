import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(request.url)
    const format = searchParams.get("format") || "json"
    const token = request.headers.get("authorization")?.split(" ")[1]
    const { id } = params

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Mock export endpoint - in production, call backend
    const exports: Record<string, () => any> = {
      json: () => ({
        document_id: id,
        format: "json",
        data: {
          /* analysis data */
        },
      }),
      markdown: () => `# Document Analysis\n\nDocument ID: ${id}\n\nAnalysis results...`,
      html: () => `<!DOCTYPE html><html><body><h1>Document Analysis</h1></body></html>`,
    }

    const exporter = exports[format] || exports.json
    const content = exporter()

    const mimeTypes: Record<string, string> = {
      json: "application/json",
      markdown: "text/markdown",
      html: "text/html",
    }

    return new NextResponse(typeof content === "string" ? content : JSON.stringify(content), {
      headers: {
        "Content-Type": mimeTypes[format],
        "Content-Disposition": `attachment; filename="export.${format}"`,
      },
    })
  } catch (error: any) {
    return NextResponse.json({ error: "Export failed: " + error.message }, { status: 500 })
  }
}
