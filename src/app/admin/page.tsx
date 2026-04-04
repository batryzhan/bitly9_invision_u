"use client";

import Link from "next/link";
import Image from "next/image";

const screenings = [
  { name: "Aigerim K.", role: "Applicant #2041", score: 9.2, scorePct: 92, status: "Shortlisted", statusColor: "bg-primary-container/10 text-primary" },
  { name: "Daulet M.", role: "Applicant #2042", score: 8.5, scorePct: 85, status: "In Review", statusColor: "bg-surface-container-high text-on-surface-variant" },
  { name: "Madina S.", role: "Applicant #2043", score: 7.4, scorePct: 74, status: "On Hold", statusColor: "bg-amber-100 text-amber-700" },
  { name: "Arman B.", role: "Applicant #2044", score: 8.8, scorePct: 88, status: "Shortlisted", statusColor: "bg-primary-container/10 text-primary" },
];

export default function AdminPage() {
  return (
    <div className="bg-surface text-on-surface min-h-screen">
      {/* Header */}
      <header className="bg-white/85 backdrop-blur-xl sticky top-0 z-50 shadow-[0_12px_32px_rgba(0,0,0,0.04)]">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-[1440px] mx-auto">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2">
              <Image src="/bitly9.svg" alt="Bitly9" width={28} height={28} className="w-7 h-7" />
              <span className="text-xl font-bold tracking-tight text-slate-900">inVision U</span>
            </div>
            <div className="hidden md:flex items-center bg-surface-container-low px-4 py-2 rounded-lg w-96">
              <span className="material-symbols-outlined text-on-surface-variant mr-3">search</span>
              <input className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-on-surface-variant/60" placeholder="Search candidates or assessments..." />
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/dashboard" className="text-slate-600 hover:text-emerald-600 transition-all">Dashboard</Link>
            <Link href="/admin" className="text-emerald-700 font-semibold border-b-2 border-emerald-500 py-1">Committee Review</Link>
            <Link href="/analyze" className="text-slate-600 hover:text-emerald-600 transition-all">Analyze</Link>
          </nav>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer">notifications</span>
            <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/20">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-on-surface">Committee Lead</p>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Admin</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-primary font-bold border-2 border-primary-container">
                C
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-8 py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2">Committee Review</h1>
            <p className="text-on-surface-variant max-w-lg">Centralized screening oversight and AI-assisted candidate evaluation.</p>
          </div>
          <button className="px-8 py-3 gradient-primary text-on-primary font-semibold rounded-full shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">person_add</span>
            Manage Reviewers
          </button>
        </div>

        {/* AI Insight */}
        <div className="mb-12 flex items-center gap-4 bg-primary-container/5 px-6 py-4 rounded-xl border-l-4 border-surface-tint">
          <div className="relative flex items-center justify-center">
            <div className="absolute w-3 h-3 bg-primary-container rounded-full animate-ping opacity-75"></div>
            <div className="relative w-2.5 h-2.5 bg-primary rounded-full"></div>
          </div>
          <p className="text-sm font-medium text-primary">
            <span className="font-bold">AI Insight:</span> 3 candidates are trending for leadership potential based on essay analysis scores.
          </p>
        </div>

        {/* Review Table */}
        <section className="mb-16">
          <div className="bg-surface-container-lowest rounded-xl shadow-[0_12px_32px_rgba(0,0,0,0.04)] overflow-hidden">
            <div className="px-8 py-6 border-b border-surface-container-low flex justify-between items-center">
              <h2 className="font-semibold text-lg">Active Screenings</h2>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant">
                  <span className="material-symbols-outlined">filter_list</span>
                </button>
                <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container-low/30">
                    <th className="px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant/70">Candidate</th>
                    <th className="px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant/70">Role</th>
                    <th className="px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant/70">AI Score</th>
                    <th className="px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant/70">Status</th>
                    <th className="px-8 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant/70">Review</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low">
                  {screenings.map((s) => (
                    <tr key={s.name} className="hover:bg-surface/50 transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-primary font-bold text-xs">
                            {s.name.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <span className="font-semibold text-on-surface">{s.name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-on-surface-variant">{s.role}</td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                            <div className="bg-primary h-full" style={{ width: `${s.scorePct}%` }}></div>
                          </div>
                          <span className="text-sm font-bold text-primary">{s.score}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1 ${s.statusColor} text-[10px] font-bold uppercase tracking-wider rounded-full`}>{s.status}</span>
                      </td>
                      <td className="px-8 py-5">
                        <button className="text-on-surface-variant hover:text-primary transition-colors">
                          <span className="material-symbols-outlined">visibility</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Committee Health */}
        <section className="mt-20 flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/3">
            <span className="text-[10px] font-black text-primary tracking-[0.2em] uppercase mb-4 block">Committee Health</span>
            <h2 className="text-3xl font-bold leading-tight mb-6">AI screening reduces review time by 60%.</h2>
            <p className="text-on-surface-variant leading-relaxed mb-8">
              By leveraging AI-assisted pre-scoring, the committee can focus human evaluation on the most promising candidates.
            </p>
            <Link href="/analyze" className="px-6 py-2 rounded-full border border-primary text-primary font-bold text-sm hover:bg-primary/5 transition-all inline-block">
              Try AI Analysis →
            </Link>
          </div>
          <div className="lg:w-2/3 grid grid-cols-2 gap-4">
            <div className="bg-surface-container-low h-64 rounded-xl p-8 flex flex-col justify-end">
              <span className="text-4xl font-black text-on-surface">48</span>
              <span className="text-sm font-medium text-on-surface-variant">Total Screenings</span>
            </div>
            <div className="bg-primary/5 h-64 rounded-xl p-8 flex flex-col justify-end border-b-4 border-primary">
              <span className="text-4xl font-black text-primary">94%</span>
              <span className="text-sm font-medium text-on-surface-variant">AI-Human Agreement</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-12 px-8 border-t border-surface-container text-center">
        <div className="max-w-screen-xl mx-auto flex flex-col items-center">
          <div className="flex items-center gap-2 text-primary font-black text-lg tracking-tighter mb-4">
            <Image src="/bitly9.svg" alt="Bitly9" width={24} height={24} className="w-6 h-6" />
            Bitly9
          </div>
          <p className="text-on-surface-variant text-xs font-medium tracking-wide">© 2024 Intelligent Screening Ecosystem. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
