"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    school: "",
    motivation: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    router.push("/dashboard");
  };

  return (
    <main className="bg-surface text-on-surface antialiased min-h-screen flex flex-col items-center justify-center p-6">
      {/* Brand Header */}
      <div className="mb-12 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Image src="/bitly9.svg" alt="Bitly9" width={44} height={44} className="w-11 h-11" />
          <span className="text-3xl font-black tracking-tighter text-on-surface">inVision U</span>
        </div>
        <p className="text-on-surface-variant text-sm font-medium tracking-wide uppercase">Bitly9 — AI Screening Excellence</p>
      </div>

      {/* Registration Container */}
      <main className="w-full max-w-[480px]">
        <div className="bg-surface-container-lowest rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-8 md:p-10">
          {/* Progress Stepper */}
          <div className="flex items-center justify-between mb-10">
            <div className="flex-1 flex flex-col gap-2">
              <div className="h-1.5 w-full bg-primary-container rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                <span className={step >= 1 ? "text-primary" : ""}>Step 1</span>
                <span className={step >= 2 ? "text-primary" : ""}>Step 2</span>
                <span className={step >= 3 ? "text-primary" : ""}>Step 3</span>
              </div>
            </div>
          </div>

          {/* Step Headers */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight text-on-surface mb-2">
              {step === 1 && "Personal Information"}
              {step === 2 && "Background Details"}
              {step === 3 && "Motivation & Goals"}
            </h1>
            <p className="text-on-surface-variant leading-relaxed">
              {step === 1 && "Let&apos;s start with the basics to set up your application profile."}
              {step === 2 && "Tell us about your educational background."}
              {step === 3 && "What drives you to apply for inVision U?"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <>
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Full Name</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">person</span>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      className="block w-full pl-11 pr-4 py-3.5 bg-surface-container-low border-0 rounded-[8px] text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/30 transition-all"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Email</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">mail</span>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="block w-full pl-11 pr-4 py-3.5 bg-surface-container-low border-0 rounded-[8px] text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/30 transition-all"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Phone Number</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">call</span>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="block w-full pl-11 pr-4 py-3.5 bg-surface-container-low border-0 rounded-[8px] text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/30 transition-all"
                      placeholder="+7 (___) ___-__-__"
                    />
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleChange("city", e.target.value)}
                    className="block w-full px-4 py-3.5 bg-surface-container-low border-0 rounded-[8px] text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/30 transition-all"
                    placeholder="Almaty"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">School / University</label>
                  <input
                    type="text"
                    value={formData.school}
                    onChange={(e) => handleChange("school", e.target.value)}
                    className="block w-full px-4 py-3.5 bg-surface-container-low border-0 rounded-[8px] text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/30 transition-all"
                    placeholder="School name"
                  />
                </div>
              </>
            )}

            {step === 3 && (
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Why do you want to join inVision U?</label>
                <textarea
                  value={formData.motivation}
                  onChange={(e) => handleChange("motivation", e.target.value)}
                  className="block w-full px-4 py-3.5 bg-surface-container-low border-0 rounded-[8px] text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/30 transition-all min-h-[150px] resize-y"
                  placeholder="Share your motivation, goals, and what makes you a strong candidate..."
                  required
                />
              </div>
            )}

            {/* Navigation */}
            <div className="pt-4 flex gap-4">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="flex-1 py-4 rounded-full bg-surface-container-high text-on-surface font-semibold transition-all"
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                disabled={loading}
                className="flex-1 gradient-primary text-on-primary font-semibold py-4 rounded-full shadow-[0_12px_32px_rgba(0,110,47,0.15)] hover:scale-[1.02] active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    Creating Account...
                  </>
                ) : (
                  <>
                    {step < 3 ? "Continue" : "Create Account"}
                    <span className="material-symbols-outlined text-xl">arrow_forward</span>
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-8 pt-8 border-t border-outline-variant/20 text-center">
            <p className="text-sm text-on-surface-variant">
              Already have an account?
              <Link href="/login" className="text-primary font-bold hover:underline ml-1">Sign In</Link>
            </p>
          </div>
        </div>
      </main>

      {/* Security Footer */}
      <footer className="mt-16 text-center text-on-surface-variant/60 text-[11px] font-medium tracking-wide">
        © 2024 BITLY9. ALL RIGHTS RESERVED.
        <span className="mx-2">|</span>
        <a className="hover:text-primary transition-colors" href="#">PRIVACY POLICY</a>
        <span className="mx-2">|</span>
        <a className="hover:text-primary transition-colors" href="#">TERMS OF SERVICE</a>
      </footer>
    </main>
  );
}
