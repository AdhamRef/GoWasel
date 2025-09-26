"use client";

import type React from "react";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Link from "next/link";
import {
  Mail,
  Eye,
  EyeOff,
  Lock,
  Sparkles,
  Zap,
  Users,
  Shield,
  CheckCircle,
} from "lucide-react";
import { Header } from "@/components/landing/header";

export default function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
      } else {
        // Redirect will be handled by the auth callback
        router.refresh();
      }
    } catch (error) {
      setError("حدث خطأ في تسجيل الدخول");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    setError("");

    try {
      // Let NextAuth handle the redirect based on user status
      await signIn("google");
    } catch (error) {
      setError("حدث خطأ في تسجيل الدخول بجوجل");
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex flex-1 flex-col lg:flex-row items-center bg-gradient-to-br from-[#0D1164]/5 via-white to-[#F78D60]/10 pt-4 pb-8 lg:py-0">
        {/* Left side - Brand messaging */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start px-4 xs:px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 py-8 lg:py-0 lg:h-[calc(100vh-81px)]">
          {/* Mobile & Desktop Content */}
          <div className="w-full max-w-md lg:max-w-none text-center lg:text-right">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 border border-gray-200 shadow-sm mb-4 lg:mb-6">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-[#EA2264]" />
              <span className="text-gray-700 text-xs sm:text-sm font-medium">
                أسرع طريقة للحصول على ليدز حقيقية
              </span>
            </div>

            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-[#0D1164] mb-3 lg:mb-4">
              انضم إلى <span className="text-[#EA2264]">جو واصل</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 mb-6 lg:mb-8 max-w-md mx-auto lg:mx-0">
              سجل الدخول لتستفيد من خدماتنا المميزة في جلب الليدز الحقيقية لعملك
            </p>

            {/* Benefits list - Hidden on mobile, shown on desktop */}
            <div className="hidden lg:block space-y-4 mb-8">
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

            {/* Testimonial - Hidden on mobile, shown on desktop */}
            <div className="hidden lg:block bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-md">
              <div className="flex items-center gap-2 text-[#F78D60] mb-2">
                {"★".repeat(5)}
              </div>
              <p className="text-gray-600 mb-3">
                "من خلال جو واصل، زادت ليدز المبيعات بنسبة 40% في أول شهر. الخدمة
                سريعة والليدز حقيقية!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#640D5F] flex items-center justify-center text-white font-medium">
                  أ
                </div>
                <div>
                  <p className="font-medium text-gray-800">أحمد السعدي</p>
                  <p className="text-sm text-gray-500">
                    مدير تسويق، شركة التقنية
                  </p>
                </div>
              </div>
            </div>

            {/* Mobile Benefits - Only shown on mobile */}
            {/* <div className="lg:hidden grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-2 bg-white/50 p-3 rounded-lg">
                <Users className="w-4 h-4 text-[#0D1164]" />
                <span className="text-xs text-gray-700">ليدز حقيقية</span>
              </div>
              <div className="flex items-center gap-2 bg-white/50 p-3 rounded-lg">
                <Zap className="w-4 h-4 text-[#640D5F]" />
                <span className="text-xs text-gray-700">تنفيذ سريع</span>
              </div>
              <div className="flex items-center gap-2 bg-white/50 p-3 rounded-lg">
                <Shield className="w-4 h-4 text-[#EA2264]" />
                <span className="text-xs text-gray-700">ضمان الجودة</span>
              </div>
              <div className="flex items-center gap-2 bg-white/50 p-3 rounded-lg">
                <CheckCircle className="w-4 h-4 text-[#F78D60]" />
                <span className="text-xs text-gray-700">عينة مجانية</span>
              </div>
            </div> */}
          </div>
        </div>

        {/* Right side - Sign in form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-4 xs:px-6 sm:px-8 lg:px-12 py-4 lg:py-0">
          <Card className="w-full max-w-sm sm:max-w-md mx-auto shadow-xl border-gray-200 bg-white/95 backdrop-blur-sm lg:my-8">
            <CardHeader className="text-center space-y-4 pb-4 sm:pb-6">
              <div className="flex justify-center mb-2">
                <div className="p-2 sm:p-3 bg-gradient-to-r from-[#0D1164]/10 to-[#640D5F]/10 rounded-full">
                  <Lock className="h-6 w-6 sm:h-8 sm:w-8 text-[#0D1164]" />
                </div>
              </div>
              <CardTitle className="text-xl sm:text-2xl font-bold text-[#0D1164]">
                تسجيل الدخول
              </CardTitle>
              <CardDescription className="text-sm sm:text-base text-gray-700">
                سجل دخول و ابدأ رحلة نجاحك مع جو واصل
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 sm:space-y-6">
              {error && (
                <Alert
                  variant="destructive"
                  className="bg-[#EA2264]/10 border-[#EA2264] text-[#640D5F] text-sm"
                >
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="button"
                variant="outline"
                className="w-full py-3 sm:py-4 text-sm sm:text-base border-2 border-[#0D1164]/20 hover:border-[#0D1164]/40 hover:bg-[#0D1164]/5 bg-transparent text-[#0D1164] font-medium"
                onClick={handleGoogleSignIn}
                disabled={isGoogleLoading}
              >
                <svg
                  className="h-4 w-4 sm:h-5 sm:w-5 mr-2"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                >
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
                {isGoogleLoading
                  ? "جاري تسجيل الدخول..."
                  : "تسجيل الدخول بجوجل"}
              </Button>

              {/* Optional: Email/Password Form (commented out as in original) */}
              {/* <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-gray-500">أو</span>
                </div>
              </div> */}

              {/* Email/Password Form Section (commented out) */}
              {/* <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm sm:text-base font-medium text-[#0D1164]">
                    البريد الإلكتروني
                  </Label>
                  <div className="relative">
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="text-right py-2 sm:py-3 text-base sm:text-lg border-2 border-gray-300 focus:border-[#0D1164] pr-10"
                      placeholder="example@domain.com"
                    />
                    <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="password" className="text-sm sm:text-base font-medium text-[#0D1164]">
                      كلمة المرور
                    </Label>
                    <Link
                      href="/auth/forgot-password"
                      className="text-xs sm:text-sm text-[#640D5F] hover:text-[#EA2264] hover:underline"
                    >
                      نسيت كلمة المرور؟
                    </Link>
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="text-right py-2 sm:py-3 text-base sm:text-lg border-2 border-gray-300 focus:border-[#0D1164] pr-10"
                      placeholder="••••••••"
                    />
                    <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                    <button
                      type="button"
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#0D1164]"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 sm:h-5 sm:w-5" />
                      ) : (
                        <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full py-3 sm:py-4 text-sm sm:text-lg font-medium bg-gradient-to-r from-[#EA2264] to-[#F78D60] hover:from-[#640D5F] hover:to-[#EA2264] text-white shadow-md hover:shadow-lg transition-all duration-300"
                  disabled={isLoading}
                >
                  {isLoading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
                  <Zap className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Button>
              </form> */}

              <div className="text-center text-xs sm:text-sm pt-3 sm:pt-4 border-t border-gray-200">
                <span className="text-gray-600">لديك مشكلة في التسجيل؟</span>
                <Link
                  href="https://wa.me/+905528139189"
                  className="text-[#EA2264] hover:text-[#640D5F] font-medium underline transition-colors mr-1"
                >
                  تواصل معنا
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}