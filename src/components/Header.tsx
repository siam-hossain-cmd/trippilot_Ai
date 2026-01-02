
import Link from 'next/link';
import { Plane, Map, FileText, LayoutGrid } from 'lucide-react';

export default function Header() {
    return (
        <header className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
            <Link href="/" className="flex items-center gap-2 group">
                <div className="bg-indigo-600 p-2 rounded-lg text-white transition-transform group-hover:scale-110">
                    <Plane className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                    TripPilot
                </span>
            </Link>
            <nav className="hidden md:flex gap-8 text-slate-600 font-medium items-center">
                <Link href="/planner" className="flex items-center gap-2 hover:text-indigo-600 transition-colors">
                    <Map className="w-4 h-4" />
                    Trip Planner
                </Link>
                <Link href="/visa" className="flex items-center gap-2 hover:text-indigo-600 transition-colors">
                    <FileText className="w-4 h-4" />
                    Visa Guide
                </Link>
                <Link href="/places" className="flex items-center gap-2 hover:text-indigo-600 transition-colors">
                    <LayoutGrid className="w-4 h-4" />
                    Places
                </Link>
            </nav>
            <div className="flex gap-4">
                {/* Placeholder for Auth or Save Trip */}
                <Link href="/admin" className="text-sm font-semibold text-slate-400 hover:text-slate-600">
                    Admin
                </Link>
            </div>
        </header>
    );
}
