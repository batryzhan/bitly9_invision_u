"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"candidate" | "committee">("candidate");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    if (role === "committee") {
      router.push("/admin");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary-container/5 blur-[120px]" />
        <div className="absolute bottom-[10%] -right-[5%] w-[30%] h-[30%] rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <div className="z-10 w-full max-w-[440px] flex flex-col items-center">
        {/* Brand Identity */}
        <div className="mb-10 flex flex-col items-center gap-3">
          <div className="p-3 rounded-2xl bg-surface-container-lowest shadow-sm">
            <Image src="/bitly9.svg" alt="Bitly9" width={48} height={48} className="w-12 h-12" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-on-surface">inVision U</h1>
          <p className="text-on-surface-variant text-sm font-medium tracking-wide uppercase">Bitly9 — AI Screening Intelligence</p>
        </div>

        {/* Login Card */}
        <div className="w-full bg-surface-container-lowest rounded-[12px] p-8 shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
          <h2 className="text-xl font-semibold text-on-surface mb-8 text-center">Sign In</h2>

          {/* Role Selector */}
          <div className="bg-surface-container-low p-1 rounded-full flex mb-8">
            <button
              onClick={() => setRole("candidate")}
              className={`flex-1 py-2.5 px-4 rounded-full text-sm font-semibold transition-all duration-200 ${
                role === "candidate"
                  ? "bg-primary-container text-on-primary shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Candidate
            </button>
            <button
              onClick={() => setRole("committee")}
              className={`flex-1 py-2.5 px-4 rounded-full text-sm font-semibold transition-all duration-200 ${
                role === "committee"
                  ? "bg-primary-container text-on-primary shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Committee
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSignIn} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold tracking-widest text-on-surface-variant uppercase ml-1">Email Address</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">mail</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-surface-container-low border-none rounded-[8px] focus:ring-2 focus:ring-primary-container/40 text-on-surface placeholder:text-outline/50 transition-all"
                  placeholder="name@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="block text-xs font-bold tracking-widest text-on-surface-variant uppercase">Password</label>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">lock</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-surface-container-low border-none rounded-[8px] focus:ring-2 focus:ring-primary-container/40 text-on-surface placeholder:text-outline/50 transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-6 rounded-full gradient-primary text-on-primary font-bold text-sm tracking-wide shadow-[0_4px_12px_rgba(34,197,94,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-surface-container-high text-center">
            <p className="text-on-surface-variant text-sm">
              Don&apos;t have an account?
              <Link href="/register" className="text-primary font-bold hover:underline ml-1">Create Account</Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 flex items-center gap-6 text-[11px] font-bold text-outline uppercase tracking-[0.1em]">
          <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <span className="w-1 h-1 rounded-full bg-outline-variant" />
          <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
          <span className="w-1 h-1 rounded-full bg-outline-variant" />
          <a className="hover:text-primary transition-colors" href="#">Support</a>
        </div>
      </div>
    </main>
  );
}
