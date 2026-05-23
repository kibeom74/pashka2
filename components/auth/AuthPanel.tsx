"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ??
  "http://127.0.0.1:8000";

type AuthTab = "login" | "signup";

type AuthPanelProps = {
  defaultTab?: AuthTab;
  className?: string;
  onSuccess?: () => void;
};

export function AuthPanel({
  defaultTab = "login",
  className,
  onSuccess,
}: AuthPanelProps) {
  const router = useRouter();
  const [tab, setTab] = useState<AuthTab>(defaultTab);
  const [signupLoading, setSignupLoading] = useState(false);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSuccess?.();
    router.push("/home");
  };

  const handleGoogleLogin = () => {
    onSuccess?.();
    router.push("/home");
  };

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const formProps = Object.fromEntries(formData.entries());


    setSignupLoading(true);
    try {
      const res = await fetch(`${API_BASE}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formProps),
      });

      const data = (await res.json()) as {
        message?: string;
        detail?: string | { msg?: string }[];
      };

      if (!res.ok) {
        const detail =
          typeof data.detail === "string"
            ? data.detail
            : Array.isArray(data.detail)
              ? data.detail.map((d) => d.msg ?? String(d)).join(", ")
              : "회원가입 요청에 실패했습니다.";
        alert(detail);
        return;
      }

      onSuccess?.();
      router.push("/home");
    } catch {
      alert("서버에 연결할 수 없습니다. 백엔드가 실행 중인지 확인해 주세요.");
    } finally {
      setSignupLoading(false);
    }
  };

  return (
    <div className={cn("w-full", className)}>
      <Tabs
        value={tab}
        onValueChange={(v) => setTab(v as AuthTab)}
        className="gap-6"
      >
        <TabsList className="grid h-11 w-full grid-cols-2 rounded-full bg-slate-100 p-1">
          <TabsTrigger
            value="login"
            className="rounded-full data-[state=active]:bg-white data-[state=active]:text-sky-700 data-[state=active]:shadow-sm"
          >
            로그인
          </TabsTrigger>
          <TabsTrigger
            value="signup"
            className="rounded-full data-[state=active]:bg-white data-[state=active]:text-sky-700 data-[state=active]:shadow-sm"
          >
            회원가입
          </TabsTrigger>
        </TabsList>

        <TabsContent value="login" className="mt-0 space-y-5">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="login-user-id">사용자 ID</Label>
              <Input
                id="login-user-id"
                name="userId"
                type="text"
                autoComplete="username"
                placeholder="아이디를 입력하세요"
                required
                className="h-11 rounded-xl border-slate-200 bg-slate-50/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="login-password">비밀번호</Label>
              <Input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="비밀번호를 입력하세요"
                required
                className="h-11 rounded-xl border-slate-200 bg-slate-50/50"
              />
            </div>
            <Button
              type="submit"
              className="h-11 w-full rounded-full bg-sky-600 text-base font-semibold hover:bg-sky-500"
            >
              로그인
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-slate-500">또는</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="h-11 w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-base font-semibold text-slate-800 transition-colors hover:bg-slate-50 flex items-center justify-center gap-2"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Google로 로그인
          </button>
        </TabsContent>

        <TabsContent value="signup" className="mt-0 space-y-5">
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="signup-id">아이디</Label>
              <Input
                id="signup-id"
                name="userId"
                type="text"
                autoComplete="username"
                placeholder="아이디"
                required
                className="h-11 rounded-xl border-slate-200 bg-slate-50/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="signup-password">비밀번호</Label>
              <Input
                id="signup-password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="비밀번호"
                required
                className="h-11 rounded-xl border-slate-200 bg-slate-50/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="signup-nickname">닉네임</Label>
              <Input
                id="signup-nickname"
                name="nickname"
                type="text"
                autoComplete="nickname"
                placeholder="닉네임"
                required
                className="h-11 rounded-xl border-slate-200 bg-slate-50/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="signup-email">이메일</Label>
              <Input
                id="signup-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="example@email.com"
                required
                className="h-11 rounded-xl border-slate-200 bg-slate-50/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="signup-address">주소</Label>
              <Input
                id="signup-address"
                name="address"
                type="text"
                autoComplete="street-address"
                placeholder="주소를 입력하세요"
                required
                className="h-11 rounded-xl border-slate-200 bg-slate-50/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="signup-phone">전화번호</Label>
              <Input
                id="signup-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="010-0000-0000"
                required
                className="h-11 rounded-xl border-slate-200 bg-slate-50/50"
              />
            </div>
            <Button
              type="submit"
              disabled={signupLoading}
              className="h-11 w-full rounded-full bg-sky-600 text-base font-semibold hover:bg-sky-500"
            >
              {signupLoading ? "처리 중..." : "회원가입"}
            </Button>
          </form>
        </TabsContent>
      </Tabs>
    </div>
  );
}
