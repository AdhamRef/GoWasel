// app/api/auth/signup/route.ts

import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma" // تأكد إن عندك ملف prisma.ts عامل export للـ PrismaClient

export async function POST(request: Request) {
  try {
    const { name, email, password, phone } = await request.json()

    // check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: "المستخدم موجود بالفعل" },
        { status: 400 }
      )
    }

    // hash password
    const passwordHash = await bcrypt.hash(password, 12)

    // create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash, // لو schema عندك مسميه password
        phone,
        role: "CLIENT",
      },
    })

    // exclude password from response
    const { passwordHash: _, ...userWithoutPassword } = user

    return NextResponse.json({
      message: "تم إنشاء الحساب بنجاح",
      user: userWithoutPassword,
    })
  } catch (error) {
    console.error("Signup error:", error)
    return NextResponse.json(
      { error: "حدث خطأ في إنشاء الحساب" },
      { status: 500 }
    )
  }
}
