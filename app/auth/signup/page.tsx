"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"
import { Eye, EyeOff, Lock, Sparkles, Zap, Users, Shield, CheckCircle } from "lucide-react"
import { Header } from "@/components/landing/header"

export default function SignUpPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <SignUpForm />
    </div>
  )
}

export function SignUpForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    setSuccess("")

    if (formData.password !== formData.confirmPassword) {
      setError("كلمات المرور غير متطابقة")
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess("تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول")
        setTimeout(() => {
          router.push("/auth/signin")
        }, 2000)
      } else {
        setError(data.error || "حدث خطأ في إنشاء الحساب")
      }
    } catch (error) {
      setError("حدث خطأ في إنشاء الحساب")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignUp = async () => {
    setIsGoogleLoading(true)
    setError("")

    try {
      await signIn("google", {
        callbackUrl: "/dashboard",
        redirect: true,
      })
    } catch (error) {
      setError("حدث خطأ في إنشاء الحساب بجوجل")
    } finally {
      setIsGoogleLoading(false)
    }
  }

  return (
    <div className="flex flex-1 flex-col lg:flex-row items-center justify-between bg-gradient-to-br from-[#0D1164]/5 via-white to-[#F78D60]/10 pt-4 pb-8 lg:py-0">
      {/* Left side - Brand messaging - Hidden on mobile, shown on desktop */}
      <div className="hidden lg:flex lg:h-[calc(100vh-81px)] w-full lg:w-1/2 flex-col justify-center items-start px-8 lg:px-12 xl:px-16 2xl:px-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 
          bg-white/90
          backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 
          border border-gray-200
          shadow-sm mb-6">
          <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-[#EA2264]" />
          <span className="text-gray-700 text-xs sm:text-sm font-medium">
            ابدأ رحلتك مع جو واصل
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0D1164] mb-4">
          انضم إلى <span className="text-[#EA2264]">جو واصل</span>
        </h1>
        
        <p className="text-lg text-gray-600 mb-8 max-w-md">
          أنشئ حسابك اليوم وابدأ في الحصول على ليدز حقيقية لعملك
        </p>

        {/* Benefits list */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-1 bg-[#0D1164]/10 rounded-full">
              <Users className="w-5 h-5 text-[#0D1164]" />
            </div>
            <span className="text-gray-700">ليدز حقيقية وموثوقة</span>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="p-1 bg-[#640D5F]/10 rounded-full">
              <Zap className="w-5 h-5 text-[#640D5F]" />
            </div>
            <span className="text-gray-700">تنفيذ سريع خلال 24 ساعة</span>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="p-1 bg-[#EA2264]/10 rounded-full">
              <Shield className="w-5 h-5 text-[#EA2264]" />
            </div>
            <span className="text-gray-700">ضمان الجودة والموثوقية</span>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="p-1 bg-[#F78D60]/10 rounded-full">
              <CheckCircle className="w-5 h-5 text-[#F78D60]" />
            </div>
            <span className="text-gray-700">عينة مجانية قبل الدفع</span>
          </div>
        </div>

        {/* Testimonial */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-md">
          <div className="flex items-center gap-2 text-[#F78D60] mb-2">
            {"★".repeat(5)}
          </div>
          <p className="text-gray-600 mb-3">
            "من خلال جو واصل، زادت ليدز المبيعات بنسبة 40% في أول شهر. الخدمة سريعة والليدز حقيقية!"
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#640D5F] flex items-center justify-center text-white font-medium">
            أ
            </div>
            <div>
              <p className="font-medium text-gray-800">أحمد السعدي</p>
              <p className="text-sm text-gray-500">مدير تسويق، شركة التقنية</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile header - Only shown on mobile */}
      <div className="lg:hidden w-full px-6 mb-6">
        <div className="text-center mb-4">
          <h1 className="text-2xl font-bold text-[#0D1164]">إنشاء حساب جديد</h1>
          <p className="text-gray-600 mt-2">انضم إلى جو واصل للاستفادة من خدماتنا</p>
        </div>
        
        {/* Mobile badge */}
        <div className="inline-flex items-center gap-2 
          bg-white/90
          backdrop-blur-sm rounded-full px-3 py-1.5
          border border-gray-200
          shadow-sm mx-auto mb-4">
          <Sparkles className="w-3 h-3 text-[#EA2264]" />
          <span className="text-gray-700 text-xs font-medium">
            ابدأ رحلتك مع جو واصل
          </span>
        </div>
      </div>

      {/* Right side - Sign up form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-4 lg:px-0">
        <Card className="w-full max-w-md mx-auto shadow-xl border-gray-200 bg-white/95 backdrop-blur-sm lg:my-8">
          <CardHeader className="text-center space-y-4 pb-6">
            <div className="flex justify-center mb-2">
              <div className="p-3 bg-gradient-to-r from-[#0D1164]/10 to-[#640D5F]/10 rounded-full">
                <Lock className="h-8 w-8 text-[#0D1164]" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-[#0D1164]">إنشاء حساب جديد</CardTitle>
            <CardDescription className="text-[#640D5F]">أنشئ حسابك للبدء في طلب العملاء المحتملين</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {error && (
              <Alert variant="destructive" className="bg-[#EA2264]/10 border-[#EA2264] text-[#640D5F]">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="border-green-200 bg-green-50 text-green-800">
                <AlertDescription>{success}</AlertDescription>
              </Alert>
            )}

            <Button
              type="button"
              variant="outline"
              className="w-full py-5 text-base border-2 border-[#0D1164]/20 hover:border-[#0D1164]/40 hover:bg-[#0D1164]/5 bg-transparent text-[#0D1164] font-medium"
              onClick={handleGoogleSignUp}
              disabled={isGoogleLoading}
            >
              {/* Google SVG Icon */}
              <svg className="ml-2 h-5 w-5" viewBox="0 0 24 24" width="24" height="24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              {isGoogleLoading ? "جاري إنشاء الحساب..." : "إنشاء حساب بجوجل"}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">أو</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-base font-medium text-[#0D1164]">
                  الاسم الكامل
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="text-right py-3 text-lg border-2 border-gray-300 focus:border-[#0D1164]"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-base font-medium text-[#0D1164]">
                  البريد الإلكتروني
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="text-right py-3 text-lg border-2 border-gray-300 focus:border-[#0D1164]"
                  placeholder="example@domain.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-base font-medium text-[#0D1164]">
                  رقم الهاتف (اختياري)
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="text-right py-3 text-lg border-2 border-gray-300 focus:border-[#0D1164]"
                  placeholder="+20 1xxxxxxxxx"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-base font-medium text-[#0D1164]">
                  كلمة المرور
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="text-right py-3 text-lg border-2 border-gray-300 focus:border-[#0D1164] pr-10"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    className="absolute left-3 top-3 text-gray-400 hover:text-[#0D1164]"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-base font-medium text-[#0D1164]">
                  تأكيد كلمة المرور
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="text-right py-3 text-lg border-2 border-gray-300 focus:border-[#0D1164] pr-10"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    className="absolute left-3 top-3 text-gray-400 hover:text-[#0D1164]"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full py-5 text-lg font-medium bg-gradient-to-r from-[#EA2264] to-[#F78D60] hover:from-[#640D5F] hover:to-[#EA2264] text-white shadow-md hover:shadow-lg transition-all duration-300"
                disabled={isLoading}
              >
                {isLoading ? "جاري إنشاء الحساب..." : "إنشاء الحساب"}
                <Zap className="ml-2 h-5 w-5" />
              </Button>
            </form>

            <div className="text-center text-base pt-4 border-t border-gray-200">
              <span className="text-gray-600">لديك حساب بالفعل؟ </span>
              <Link 
                href="/auth/signin" 
                className="text-[#EA2264] hover:text-[#640D5F] font-medium hover:underline transition-colors"
              >
                تسجيل الدخول
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}