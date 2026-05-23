"use client";

import { GoogleLoginButton } from "@/components/auth/GoogleLoginButton";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="w-full max-w-md">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            AI 서비스 개발
          </h1>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            교육 플랫폼
          </h2>
          <p className="text-slate-600 text-sm">
            K-Digital Training | AI Transformation Academy
          </p>
        </div>

        <div className="rounded-3xl border-2 border-slate-200 bg-white p-10 shadow-xl">
          <div className="space-y-4">
            <GoogleLoginButton />
            
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-300" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-2 text-sm text-slate-500">또는</span>
              </div>
            </div>

            <button
              type="button"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-6 py-3 text-center font-medium text-slate-700 transition-all hover:bg-slate-100 active:bg-slate-200"
            >
              아이디로 로그인
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          IBM x RedHat과 함께하는 AI 서비스 개발 교육 프로그램
        </p>
      </div>
    </main>
  );
}
