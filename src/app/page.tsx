
import Header from "@/components/Header";
import Link from "next/link";
import { Map, FileText, ArrowRight, LayoutGrid } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] relative overflow-hidden font-sans">

      {/* Background Splashes */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-100/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <Header />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-20">

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            AI-Powered Travel Agent
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-8 tracking-tight leading-tight">
            Your entire journey, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              intelligently planned.
            </span>
          </h1>

          <p className="text-xl text-slate-500 mb-10 leading-relaxed">
            From generating the perfect date-wise itinerary to checking visa rules and finding hidden gems—TripPilot handles the chaos so you can travel.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/planner" className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-xl shadow-slate-900/10">
              <Map className="w-5 h-5" />
              Start Planning
            </Link>
            <Link href="/visa" className="bg-white hover:bg-indigo-50 text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all">
              <FileText className="w-5 h-5" />
              Check Visa
            </Link>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Feature 1: Planner */}
          <Link href="/planner" className="group relative bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:border-indigo-100 transition-all overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-[100px] -mr-8 -mt-8 transition-transform group-hover:scale-110" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-indigo-600/30">
                <Map className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Trip Planner</h3>
              <p className="text-slate-500 mb-6">
                Tell us where and when, and our AI will build a complete day-by-day roadmap tailored to your interests.
              </p>
              <span className="font-bold text-indigo-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                Try it out <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Feature 2: Visa */}
          <Link href="/visa" className="group relative bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:border-purple-100 transition-all overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-bl-[100px] -mr-8 -mt-8 transition-transform group-hover:scale-110" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-purple-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-purple-600/30">
                <FileText className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Visa Assistant</h3>
              <p className="text-slate-500 mb-6">
                Instantly check visa requirements for any country pair. Verified official data explained simply.
              </p>
              <span className="font-bold text-purple-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                Check Requirements <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Feature 3: Places */}
          <Link href="/places" className="group relative bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:border-emerald-100 transition-all overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-[100px] -mr-8 -mt-8 transition-transform group-hover:scale-110" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-emerald-600/30">
                <LayoutGrid className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Explore Places</h3>
              <p className="text-slate-500 mb-6">
                Discover top attractions, hidden gems, and must-visit spots for your next destination.
              </p>
              <span className="font-bold text-emerald-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                Explore Now <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

        </div>
      </div>
    </main>
  );
}
