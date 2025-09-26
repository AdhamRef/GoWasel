import { type NextRequest, NextResponse } from "next/server"
import { readFile } from "fs/promises"
import { join } from "path"

export async function GET(request: NextRequest, { params }: { params: { filename: string } }) {
  try {
    const filename = params.filename

    // Basic security check - only allow CSV files and prevent directory traversal
    if (!filename.endsWith(".csv") || filename.includes("..") || filename.includes("/")) {
      return NextResponse.json({ error: "اسم ملف غير صحيح" }, { status: 400 })
    }

    const filepath = join(process.cwd(), "uploads", filename)

    try {
      const fileBuffer = await readFile(filepath)

      return new NextResponse(fileBuffer, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename="${filename}"`,
        },
      })
    } catch (error) {
      return NextResponse.json({ error: "الملف غير موجود" }, { status: 404 })
    }
  } catch (error) {
    console.error("File serve error:", error)
    return NextResponse.json({ error: "حدث خطأ في تحميل الملف" }, { status: 500 })
  }
}
