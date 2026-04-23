import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { AmsLogo } from "./AmsLogo";
import { ArrowLeft } from "lucide-react";

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("dain21c@hyds.kr");
  const [password, setPassword] = useState("1");
  const [resetEmail, setResetEmail] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    alert("비밀번호 재설정 링크가 이메일로 전송되었습니다.");
    setShowForgotPassword(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Brand Section */}
      <div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #2A4B9B 0%, #1a2f6f 50%, #0f1937 100%)",
        }}
      >
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute top-20 left-20 w-64 h-64 rounded-full"
            style={{
              background:
                "radial-gradient(circle, #1FC5A8 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-32 right-32 w-96 h-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, #1FC5A8 0%, transparent 70%)",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center items-center w-full px-16 text-white">
          <div className="max-w-md space-y-8">
            <div className="space-y-4">
              <AmsLogo size="lg" showText={true} variant="white" />
              <h1 className="text-4xl mt-8">
                오늘도
                <br />
                좋은 하루 되세요
              </h1>
              <p className="text-lg opacity-90">
                한영DS 직원 여러분을 위한
                <br />
                통합 업무 공간입니다
              </p>
            </div>

            <div className="space-y-4 pt-8">
              <div className="flex items-start gap-3">
                <div
                  className="w-2 h-2 rounded-full mt-2"
                  style={{ backgroundColor: "#1FC5A8" }}
                />
                <div>
                  <h3 className="mb-1">메일, 일정, 결재</h3>
                  <p className="text-sm opacity-80">
                    자주 쓰는 기능을 한 곳에서
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div
                  className="w-2 h-2 rounded-full mt-2"
                  style={{ backgroundColor: "#1FC5A8" }}
                />
                <div>
                  <h3 className="mb-1">언제 어디서나</h3>
                  <p className="text-sm opacity-80">PC와 모바일에서 동일하게</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div
                  className="w-2 h-2 rounded-full mt-2"
                  style={{ backgroundColor: "#1FC5A8" }}
                />
                <div>
                  <h3 className="mb-1">안전한 업무 환경</h3>
                  <p className="text-sm opacity-80">
                    회사 정보를 안전하게 보호
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <AmsLogo size="lg" showText={true} />
          </div>

          {/* Form Header */}
          <div className="space-y-2">
            {showForgotPassword ? (
              <>
                <h2 className="text-3xl" style={{ color: "#2A4B9B" }}>
                  비밀번호 찾기
                </h2>
                <p className="text-muted-foreground">
                  등록된 이메일 주소를 입력해주세요
                </p>
              </>
            ) : (
              <>
                <h2 className="text-3xl" style={{ color: "#2A4B9B" }}>
                  환영합니다
                </h2>
                <p className="text-muted-foreground">
                  계정에 로그인하여 시작하세요
                </p>
              </>
            )}
          </div>

          {/* Form */}
          {!showForgotPassword ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">이메일</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@hyds.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 border-gray-200 focus:border-transparent"
                    style={{
                      borderColor: "#E5E7EB",
                    }}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">비밀번호</Label>
                    <button
                      type="button"
                      onClick={() => setShowForgotPassword(true)}
                      className="text-sm hover:underline transition-colors"
                      style={{ color: "#2A4B9B" }}
                    >
                      비밀번호를 잊으셨나요?
                    </button>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 border-gray-200 focus:border-transparent"
                    style={{
                      borderColor: "#E5E7EB",
                    }}
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-white transition-all hover:shadow-lg"
                style={{
                  backgroundColor: "#2A4B9B",
                }}
              >
                로그인
              </Button>
            </form>
          ) : (
            <form onSubmit={handleForgotPassword} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="reset-email">이메일</Label>
                <Input
                  id="reset-email"
                  type="email"
                  placeholder="example@hyds.com"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className="h-12 border-gray-200 focus:border-transparent"
                  style={{
                    borderColor: "#E5E7EB",
                  }}
                  required
                />
              </div>

              <div className="space-y-3">
                <Button
                  type="submit"
                  className="w-full h-12 text-white transition-all hover:shadow-lg"
                  style={{
                    backgroundColor: "#2A4B9B",
                  }}
                >
                  비밀번호 재설정 링크 보내기
                </Button>

                <button
                  type="button"
                  onClick={() => setShowForgotPassword(false)}
                  className="w-full flex items-center justify-center gap-2 text-sm hover:underline transition-colors py-2"
                  style={{ color: "#2A4B9B" }}
                >
                  <ArrowLeft className="h-4 w-4" />
                  로그인으로 돌아가기
                </button>
              </div>
            </form>
          )}

          {/* Footer */}
          <div className="pt-8 text-center">
            <p className="text-xs text-muted-foreground">
              © 2025 한영DS. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
