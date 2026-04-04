import Image from "next/image";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="pt-24 min-h-screen">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-4 bg-white/85 backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-12 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2">
            <Image src="/bitly9.svg" alt="Bitly9" width={32} height={32} className="w-8 h-8" />
            <span className="text-2xl font-semibold tracking-tighter text-slate-900">inVision U</span>
          </div>
          <div className="hidden md:flex items-center gap-8 flex-1">
            <a href="#features" className="text-emerald-600 font-bold border-b-2 border-emerald-500 pb-1 tracking-tight">Features</a>
            <a href="#how-it-works" className="text-slate-600 font-medium hover:text-emerald-500 transition-colors tracking-tight">How It Works</a>
            <a href="#analysis" className="text-slate-600 font-medium hover:text-emerald-500 transition-colors tracking-tight">Analysis</a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="px-4 py-2.5 text-slate-600 font-medium text-sm hover:text-emerald-500 transition-colors">
              Sign In
            </Link>
            <Link href="/register" className="px-6 py-2.5 rounded-full gradient-primary text-white font-semibold text-sm active:scale-[1.02] transition-transform duration-200">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-8 py-20 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="z-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-container/15 text-primary text-xs font-bold tracking-widest uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-container mr-2 animate-pulse"></span>
              Next-Gen Screening
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-on-surface mb-8 leading-[1.1]">
              Elevate Your Selection with <span className="text-transparent bg-clip-text gradient-primary">AI Intelligence</span>
            </h1>
            <p className="text-xl text-on-surface-variant leading-relaxed mb-10 max-w-lg">
              Transform candidate assessment through deep objective screening. Uncover high-potential talent with inVision U&apos;s cognitive evaluation engine.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/register" className="px-8 py-4 rounded-full gradient-primary text-white font-bold text-lg shadow-lg shadow-primary/20 active:scale-95 transition-transform text-center">
                Get Started
              </Link>
              <Link href="/analyze" className="px-8 py-4 rounded-full bg-surface-container-high text-on-surface font-semibold text-lg hover:bg-surface-container-highest transition-colors text-center">
                Analyze Essay / CV
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl"></div>
            <div className="bg-white/80 backdrop-blur-sm p-5 rounded-[1.5rem] shadow-[0_32px_64px_rgba(0,0,0,0.08)] relative z-10 border border-surface-container-high/50">
              {/* Mini navbar */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-primary-container/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-sm">analytics</span>
                  </div>
                  <span className="text-sm font-bold text-on-surface">Bitly9 Dashboard</span>
                </div>
                <span className="text-[10px] font-bold text-primary bg-primary-container/10 px-2 py-0.5 rounded-full">AI ACTIVE</span>
              </div>

              {/* Candidate card */}
              <div className="bg-surface-container-low rounded-xl p-4 mb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-primary-container/20 flex items-center justify-center text-primary font-bold text-xs">AK</div>
                  <div>
                    <p className="text-sm font-semibold text-on-surface">Aigerim K.</p>
                    <p className="text-[10px] text-on-surface-variant">Applicant #2041</p>
                  </div>
                </div>
                <div className="space-y-2.5">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[11px] text-on-surface-variant">Leadership</span>
                      <span className="text-[11px] font-bold text-primary">92%</span>
                    </div>
                    <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                      <div className="h-full gradient-primary rounded-full" style={{ width: "92%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[11px] text-on-surface-variant">Motivation</span>
                      <span className="text-[11px] font-bold text-primary">88%</span>
                    </div>
                    <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                      <div className="h-full gradient-primary rounded-full" style={{ width: "88%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[11px] text-on-surface-variant">Communication</span>
                      <span className="text-[11px] font-bold text-primary">95%</span>
                    </div>
                    <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                      <div className="h-full gradient-primary rounded-full" style={{ width: "95%" }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-surface-container-low rounded-lg p-3 text-center">
                  <p className="text-lg font-black text-on-surface">12</p>
                  <p className="text-[9px] text-on-surface-variant uppercase tracking-wide">To Review</p>
                </div>
                <div className="bg-primary/5 rounded-lg p-3 text-center">
                  <p className="text-lg font-black text-primary">87</p>
                  <p className="text-[9px] text-on-surface-variant uppercase tracking-wide">Avg Score</p>
                </div>
                <div className="bg-surface-container-low rounded-lg p-3 text-center">
                  <p className="text-lg font-black text-on-surface">48</p>
                  <p className="text-[9px] text-on-surface-variant uppercase tracking-wide">Screened</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section id="features" className="px-8 py-24 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-on-surface mb-4">Precision Intelligence</h2>
            <div className="w-24 h-1 gradient-primary rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-10 rounded-[12px] shadow-[0_12px_32px_rgba(0,0,0,0.02)] border-l-4 border-primary transition-all hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]">
              <div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary mb-8">
                <span className="material-symbols-outlined text-3xl">psychology</span>
              </div>
              <h3 className="text-xl font-bold mb-4">AI Scoring</h3>
              <p className="text-on-surface-variant leading-relaxed">Advanced linguistic models evaluate essays and CVs for leadership potential, motivation, and authenticity.</p>
            </div>
            <div className="bg-surface-container-lowest p-10 rounded-[12px] shadow-[0_12px_32px_rgba(0,0,0,0.02)] border-l-4 border-primary transition-all hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]">
              <div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary mb-8">
                <span className="material-symbols-outlined text-3xl">groups</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Committee Oversight</h3>
              <p className="text-on-surface-variant leading-relaxed">Human-in-the-loop review. The committee always makes the final decision — AI is a transparent support tool.</p>
            </div>
            <div className="bg-surface-container-lowest p-10 rounded-[12px] shadow-[0_12px_32px_rgba(0,0,0,0.02)] border-l-4 border-primary transition-all hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]">
              <div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary mb-8">
                <span className="material-symbols-outlined text-3xl">balance</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Bias-Free Evaluation</h3>
              <p className="text-on-surface-variant leading-relaxed">Algorithms evaluate merit-based signals only. No demographic, racial, or socioeconomic proxies used.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="px-8 py-24 bg-surface-container">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-bold text-on-surface mb-6">Workflow Intelligence</h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">From raw submission to data-backed decisions in minutes.</p>
        </div>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-4">
          <div className="p-8 bg-surface-container-lowest rounded-[12px] shadow-[0_12px_32px_rgba(0,0,0,0.02)] transition-transform hover:-translate-y-2">
            <div className="text-4xl font-black text-primary/10 mb-6">01</div>
            <h3 className="font-bold text-lg mb-2">Submission</h3>
            <p className="text-sm text-on-surface-variant">Candidates submit essays or CVs through the secure portal.</p>
          </div>
          <div className="p-8 bg-surface-container-lowest rounded-[12px] shadow-[0_12px_32px_rgba(0,0,0,0.02)] transition-transform hover:-translate-y-2">
            <div className="text-4xl font-black text-primary/10 mb-6">02</div>
            <h3 className="font-bold text-lg mb-2">AI Analysis</h3>
            <p className="text-sm text-on-surface-variant">Our engine performs deep semantic scoring against evaluation criteria.</p>
          </div>
          <div className="p-8 bg-surface-container-lowest rounded-[12px] shadow-[0_12px_32px_rgba(0,0,0,0.02)] transition-transform hover:-translate-y-2">
            <div className="text-4xl font-black text-primary/10 mb-6">03</div>
            <h3 className="font-bold text-lg mb-2">Committee Review</h3>
            <p className="text-sm text-on-surface-variant">Committees review AI-augmented data and finalize selection with full transparency.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-[2rem] gradient-primary p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-gradient-to-br from-primary to-primary-container"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to discover future leaders?</h2>
              <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">Join inVision U in identifying the next generation of change-makers through AI-powered screening.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register" className="px-10 py-5 rounded-full bg-white text-primary font-bold text-lg hover:shadow-xl transition-all active:scale-95">
                  Start Screening
                </Link>
                <Link href="/analyze" className="px-10 py-5 rounded-full border-2 border-white/30 text-white font-bold text-lg hover:bg-white/10 transition-all">
                  Try Analysis Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-12 px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Image src="/bitly9.svg" alt="Bitly9" width={24} height={24} className="w-6 h-6" />
              <span className="text-lg font-bold">inVision U Screening</span>
            </div>
            <p className="text-slate-500 text-sm">© 2024 Bitly9 — Decentrathon 5.0</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-slate-500 text-sm hover:text-emerald-500 transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 text-sm hover:text-emerald-500 transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-500 text-sm hover:text-emerald-500 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
