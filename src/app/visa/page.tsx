
import VisaSearch from "@/components/VisaSearch";
import Header from "@/components/Header";

export default function VisaPage() {
    return (
        <main className="min-h-screen bg-[#F8FAFC] relative overflow-hidden font-sans selection:bg-indigo-100 decoration-slate-900">

            {/* Background */}
            <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-indigo-50 to-transparent pointer-events-none" />
            <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-purple-100 rounded-full blur-3xl opacity-50 pointer-events-none" />

            <Header />

            <div className="relative z-10 pt-12 pb-12 px-4 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
                    Wait-less <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                        Visa Guidance.
                    </span>
                </h1>
                <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
                    Official requirements explained simply by AI. No legal advice, just clarity.
                </p>

                <VisaSearch />
            </div>

        </main>
    );
}
