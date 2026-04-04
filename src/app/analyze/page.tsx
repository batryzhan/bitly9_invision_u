"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface AnalysisResult {
  leadership: number;
  motivation: number;
  authenticity: number;
  communication: number;
  skills: number;
  overall: number;
  summary: string;
  aiLikelihood?: number;
  growthTrajectory?: number;
  strengths: string[];
  weaknesses: string[];
}

export default function AnalyzePage() {
  const [text, setText] = useState("");
  const [type, setType] = useState<"essay" | "cv">("essay");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (text.length < 20) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, type }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Analysis failed");
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const ScoreBar = ({ label, score, color = "gradient-primary" }: { label: string; score: number; color?: string }) => (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-semibold text-on-surface">{label}</span>
        <span className="text-sm font-bold text-primary">{score}/100</span>
      </div>
      <div className="w-full h-2.5 bg-surface-container-high rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${color === "gradient-primary" ? "gradient-primary" : ""}`}
          style={{
            width: `${Math.min(score, 100)}%`,
            background: score < 50
              ? "linear-gradient(90deg, #ba1a1a, #ff8b7c)"
              : score < 70
              ? "linear-gradient(90deg, #d4a000, #ffda74)"
              : "linear-gradient(135deg, #006e2f, #22c55e)",
          }}
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface">
      {/* Navbar */}
      <nav className="bg-white/85 backdrop-blur-xl sticky top-0 z-50 shadow-[0_12px_32px_rgba(0,0,0,0.04)]">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-[1440px] mx-auto">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/bitly9.svg" alt="Bitly9" width={28} height={28} className="w-7 h-7" />
            <span className="text-xl font-bold tracking-tight text-slate-900">inVision U</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/landing" className="text-slate-600 hover:text-emerald-600 transition-colors font-label tracking-wide py-1 hidden md:block">Home</Link>
            <Link href="/login" className="text-slate-600 hover:text-emerald-600 transition-colors font-label tracking-wide py-1">Sign In</Link>
            <Link href="/analyze" className="text-emerald-700 font-semibold border-b-2 border-emerald-500 py-1 font-label tracking-wide">Analyze</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-[900px] mx-auto px-8 py-12">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary-container/10 rounded-xl">
              <span className="material-symbols-outlined text-primary text-2xl">analytics</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">AI Analysis</h1>
          </div>
          <p className="text-on-surface-variant max-w-xl">
            Submit an essay or CV for AI-powered evaluation. Our engine analyzes leadership potential, motivation, authenticity, communication, and skills.
          </p>
        </div>

        {/* Input Form */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-8">
          {/* Type Selector */}
          <div className="bg-surface-container-low p-1 rounded-full flex mb-6 w-fit">
            <button
              onClick={() => setType("essay")}
              className={`py-2 px-6 rounded-full text-sm font-semibold transition-all duration-200 ${
                type === "essay" ? "bg-primary-container text-on-primary shadow-sm" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-sm mr-1 align-middle">edit_note</span> Essay
            </button>
            <button
              onClick={() => setType("cv")}
              className={`py-2 px-6 rounded-full text-sm font-semibold transition-all duration-200 ${
                type === "cv" ? "bg-primary-container text-on-primary shadow-sm" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-sm mr-1 align-middle">badge</span> CV / Resume
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="space-y-2 mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">
                {type === "essay" ? "Essay Text" : "CV Content"}
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full px-4 py-4 bg-surface-container-low border-0 rounded-[8px] text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/30 transition-all min-h-[220px] resize-y leading-relaxed"
                placeholder={
                  type === "essay"
                    ? "Paste the candidate essay here. Our AI will evaluate leadership potential, motivation, authenticity, communication, and skills..."
                    : "Paste the CV/resume text here. Our AI will assess skills, experience, growth trajectory, and potential..."
                }
              />
              <p className="text-xs text-on-surface-variant text-right">{text.length} characters</p>
            </div>

            <button
              type="submit"
              disabled={loading || text.length < 20}
              className="w-full py-4 gradient-primary text-on-primary font-bold text-sm tracking-wide rounded-full shadow-[0_4px_12px_rgba(34,197,94,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60 disabled:hover:scale-100"
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  Analyzing with AI...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                  Analyze {type === "essay" ? "Essay" : "CV"}
                </>
              )}
            </button>
          </form>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 p-4 bg-error/5 border border-error/20 rounded-xl flex items-center gap-3">
            <span className="material-symbols-outlined text-error">error</span>
            <p className="text-sm text-on-surface font-medium">{error}</p>
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="mt-10 space-y-8">
            {/* Overall Score */}
            <div className="bg-surface-container-lowest rounded-xl shadow-sm p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-primary-container/10 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                </div>
                <span className="text-[11px] font-bold text-primary uppercase tracking-wider">AI Analysis Complete</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Overall Score Circle */}
                <div className="flex flex-col items-center justify-center">
                  <div className="relative w-32 h-32">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="54" fill="none" stroke="#e2e2e2" strokeWidth="8" />
                      <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke="url(#score-gradient)"
                        strokeWidth="8"
                        strokeDasharray={`${2 * Math.PI * 54}`}
                        strokeDashoffset={`${2 * Math.PI * 54 * (1 - result.overall / 100)}`}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                      <defs>
                        <linearGradient id="score-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#006e2f" />
                          <stop offset="100%" stopColor="#22c55e" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-black text-on-surface">{result.overall}</span>
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Overall</span>
                    </div>
                  </div>
                </div>

                {/* Scores */}
                <div className="md:col-span-2 space-y-4">
                  <ScoreBar label="Leadership Potential" score={result.leadership} />
                  <ScoreBar label="Motivation" score={result.motivation} />
                  <ScoreBar label="Authenticity" score={result.authenticity} />
                  <ScoreBar label="Communication" score={result.communication} />
                  <ScoreBar label="Skills & Experience" score={result.skills} />
                </div>
              </div>
            </div>

            {/* AI Summary */}
            <div className="bg-surface-container-lowest rounded-xl shadow-sm p-8">
              <h3 className="text-lg font-bold text-on-surface mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">smart_toy</span>
                AI Assessment
              </h3>
              <p className="text-on-surface-variant leading-relaxed italic mb-6 bg-surface-container-low p-4 rounded-lg">{result.summary}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">thumb_up</span> Strengths
                  </h4>
                  <ul className="space-y-2">
                    {result.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-on-surface-variant">
                        <span className="material-symbols-outlined text-primary-container text-sm mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-tertiary uppercase tracking-wider flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">tips_and_updates</span> Areas to Improve
                  </h4>
                  <ul className="space-y-2">
                    {result.weaknesses.map((w, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-on-surface-variant">
                        <span className="material-symbols-outlined text-tertiary-container text-sm mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                        {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* AI Detection (for essays) */}
            {type === "essay" && result.aiLikelihood !== undefined && (
              <div className="bg-surface-container-lowest rounded-xl shadow-sm p-8">
                <h3 className="text-lg font-bold text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">verified_user</span>
                  Authenticity Check
                </h3>
                <div className="flex items-center gap-6">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-on-surface">Likelihood of AI-generated content</span>
                      <span className={`text-sm font-bold px-3 py-1 rounded-full ${
                        result.aiLikelihood < 30 ? "bg-green-100 text-green-700" :
                        result.aiLikelihood < 60 ? "bg-yellow-100 text-yellow-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {result.aiLikelihood}%
                      </span>
                    </div>
                    <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: `${result.aiLikelihood}%`,
                          background: result.aiLikelihood < 30
                            ? "#22c55e"
                            : result.aiLikelihood < 60
                            ? "linear-gradient(90deg, #22c55e, #d4a000)"
                            : "linear-gradient(90deg, #d4a000, #ba1a1a)",
                        }}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-on-surface-variant max-w-xs">
                    {result.aiLikelihood < 30
                      ? "Content appears authentic and human-written."
                      : result.aiLikelihood < 60
                      ? "Some patterns may suggest AI assistance, but human authoring is likely."
                      : "Significant indicators of AI-generated content detected."}
                  </p>
                </div>
              </div>
            )}

            {/* Growth Trajectory (for CVs) */}
            {type === "cv" && result.growthTrajectory !== undefined && (
              <div className="bg-surface-container-lowest rounded-xl shadow-sm p-8">
                <h3 className="text-lg font-bold text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">trending_up</span>
                  Growth Trajectory
                </h3>
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-black text-primary">{result.growthTrajectory}/100</span>
                  <p className="text-sm text-on-surface-variant">
                    Assessment of the candidate&apos;s path traveled and growth potential based on their CV.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 py-8 border-t border-surface-container text-center">
        <p className="text-on-surface-variant text-xs font-medium tracking-wide">
          © 2024 Bitly9 — AI Screening for inVision U · Decentrathon 5.0
        </p>
      </footer>
    </div>
  );
}
