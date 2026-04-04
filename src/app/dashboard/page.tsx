"use client";

import Link from "next/link";
import Image from "next/image";

const candidates = [
  { name: "Aigerim K.", initials: "AK", color: "bg-emerald-100 text-emerald-700", stage: "Screening Assessment", status: "Pending", statusColor: "bg-surface-container-high text-on-surface-variant", date: "Apr 1, 2024" },
  { name: "Daulet M.", initials: "DM", color: "bg-blue-100 text-blue-700", stage: "Essay Review", status: "In Progress", statusColor: "bg-primary-container/15 text-primary", date: "Apr 2, 2024" },
  { name: "Madina S.", initials: "MS", color: "bg-purple-100 text-purple-700", stage: "Final Review", status: "Selected", statusColor: "bg-primary text-on-primary", date: "Apr 3, 2024" },
  { name: "Arman B.", initials: "AB", color: "bg-orange-100 text-orange-700", stage: "Cultural Fit", status: "Scheduled", statusColor: "bg-orange-100 text-orange-700", date: "Apr 4, 2024" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Navbar */}
      <nav className="bg-white/85 backdrop-blur-xl sticky top-0 z-50 shadow-[0_12px_32px_rgba(0,0,0,0.04)]">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-[1440px] mx-auto">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2">
              <Image src="/bitly9.svg" alt="Bitly9" width={28} height={28} className="w-7 h-7" />
              <span className="text-xl font-bold tracking-tight text-slate-900">inVision U</span>
            </div>
            <div className="hidden md:flex items-center bg-surface-container-low rounded-lg px-4 py-2 w-96 group focus-within:ring-2 ring-primary-fixed-dim/40 transition-all">
              <span className="material-symbols-outlined text-on-surface-variant mr-3">search</span>
              <input className="bg-transparent border-none focus:ring-0 w-full text-sm placeholder:text-on-surface-variant" placeholder="Search candidates or screenings..." />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-8">
              <Link href="/dashboard" className="text-emerald-700 font-semibold border-b-2 border-emerald-500 py-1 tracking-wide">Dashboard</Link>
              <Link href="/analyze" className="text-slate-600 hover:text-emerald-600 transition-colors tracking-wide py-1">Analyze</Link>
              <Link href="/admin" className="text-slate-600 hover:text-emerald-600 transition-colors tracking-wide py-1">Committee</Link>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:scale-[1.02]">notifications</span>
            <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container border border-outline-variant/20 flex items-center justify-center bg-emerald-100 text-emerald-700 font-bold text-sm">
              C
            </div>
          </div>
        </div>
      </nav>

      <div className="flex max-w-[1440px] mx-auto min-h-screen">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col h-screen w-64 sticky top-[72px] py-6 px-4">
          <div className="flex flex-col gap-2">
            <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-emerald-50 text-emerald-700 rounded-r-full">
              <span className="material-symbols-outlined">dashboard</span>
              <span className="font-medium text-sm">Dashboard</span>
            </Link>
            <Link href="/analyze" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-r-full">
              <span className="material-symbols-outlined">analytics</span>
              <span className="font-medium text-sm">Analyze Essay/CV</span>
            </Link>
            <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-r-full">
              <span className="material-symbols-outlined">groups</span>
              <span className="font-medium text-sm">Committee Review</span>
            </Link>
          </div>
          <div className="mt-auto px-4">
            <div className="p-4 bg-primary-container/10 rounded-2xl border border-primary-container/20">
              <div className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Bitly9</div>
              <p className="text-xs text-on-surface-variant leading-relaxed">AI-powered screening for inVision U.</p>
              <Link href="/analyze" className="mt-3 text-xs font-bold text-primary hover:underline block">Try Analysis →</Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 px-8 py-10">
          <header className="flex justify-between items-end mb-10">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-on-surface">Dashboard</h1>
              <p className="text-on-surface-variant">Welcome back. You have 12 candidates to review today.</p>
            </div>
            <button className="gradient-primary text-on-primary font-semibold px-8 py-3 rounded-full hover:scale-[1.02] active:scale-95 transition-all shadow-[0_12px_32px_rgba(0,110,47,0.15)] flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">add</span>
              New Application
            </button>
          </header>

          {/* Score Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <div className="bg-white p-6 rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] group hover:shadow-lg relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start mb-4">
                <span className="material-symbols-outlined text-primary p-2 bg-primary-container/10 rounded-lg">star</span>
                <span className="text-emerald-500 text-xs font-bold">+12%</span>
              </div>
              <h3 className="text-on-surface-variant text-sm font-semibold mb-1">Leadership</h3>
              <div className="text-3xl font-black text-on-surface">84<span className="text-lg text-on-surface-variant/40">/100</span></div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] group hover:shadow-lg relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start mb-4">
                <span className="material-symbols-outlined text-primary p-2 bg-primary-container/10 rounded-lg">bolt</span>
                <span className="text-emerald-500 text-xs font-bold">+5%</span>
              </div>
              <h3 className="text-on-surface-variant text-sm font-semibold mb-1">Motivation</h3>
              <div className="text-3xl font-black text-on-surface">92<span className="text-lg text-on-surface-variant/40">/100</span></div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] group hover:shadow-lg relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start mb-4">
                <span className="material-symbols-outlined text-primary p-2 bg-primary-container/10 rounded-lg">verified</span>
                <span className="text-on-surface-variant text-xs font-medium">Verified</span>
              </div>
              <h3 className="text-on-surface-variant text-sm font-semibold mb-1">Authenticity</h3>
              <div className="text-3xl font-black text-on-surface">76<span className="text-lg text-on-surface-variant/40">/100</span></div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] group hover:shadow-lg relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start mb-4">
                <span className="material-symbols-outlined text-primary p-2 bg-primary-container/10 rounded-lg">chat</span>
                <span className="text-primary text-xs font-bold">Top 3%</span>
              </div>
              <h3 className="text-on-surface-variant text-sm font-semibold mb-1">Communication</h3>
              <div className="text-3xl font-black text-on-surface">98<span className="text-lg text-on-surface-variant/40">/100</span></div>
            </div>
          </div>

          {/* Applications Table */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-surface-container">
                <h2 className="text-lg font-bold">Active Applications</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-surface-container-low">
                    <tr>
                      <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-[#6B7280]">Candidate</th>
                      <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-[#6B7280]">Stage</th>
                      <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-[#6B7280]">Status</th>
                      <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-[#6B7280]">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container">
                    {candidates.map((c) => (
                      <tr key={c.name} className="hover:bg-surface-container-low transition-colors">
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${c.color}`}>{c.initials}</div>
                            <div className="font-medium text-sm">{c.name}</div>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-sm text-on-surface-variant">{c.stage}</td>
                        <td className="px-6 py-5">
                          <span className={`${c.statusColor} text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider`}>{c.status}</span>
                        </td>
                        <td className="px-6 py-5 text-sm text-on-surface-variant">{c.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* AI Summary */}
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="flex items-center gap-2 mb-6">
                  <div className="bg-primary-container/15 flex items-center gap-2 px-3 py-1.5 rounded-lg">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                    <span className="text-[11px] font-bold text-primary uppercase tracking-wider">AI Summary</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-on-surface leading-tight">Insight of the Week</h3>
                  <div className="bg-surface-container-low p-6 rounded-lg">
                    <p className="text-sm text-on-surface-variant leading-relaxed italic">
                      &quot;Candidate pools show a <span className="text-primary font-bold">22% increase</span> in leadership potential. Focus on Authenticity scores for upcoming reviews.&quot;
                    </p>
                  </div>
                  <div className="flex items-center gap-4 pt-4 border-t border-surface-container">
                    <div className="p-2 bg-emerald-50 rounded-full">
                      <span className="material-symbols-outlined text-primary text-xl">lightbulb</span>
                    </div>
                    <div className="text-xs text-on-surface-variant">Generated from 48 active screenings</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
