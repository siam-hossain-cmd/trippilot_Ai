'use client';

import Header from "@/components/Header";
import { useState } from "react";
import { generateItinerary } from "@/app/actions";
import { Loader2, Map, Calendar, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";

export default function PlannerPage() {
    const [destination, setDestination] = useState("");
    const [days, setDays] = useState(3);
    const [interests, setInterests] = useState("");
    const [loading, setLoading] = useState(false);
    const [itinerary, setItinerary] = useState<string | null>(null);

    const handlePlan = async () => {
        if (!destination) return;
        setLoading(true);
        setItinerary(null);
        try {
            // Split interests by comma
            const interestList = interests.split(',').map(s => s.trim()).filter(Boolean);
            const result = await generateItinerary(destination, days, interestList);

            if (result.success && result.markdown) {
                setItinerary(result.markdown);
            } else if (result.error) {
                alert(result.error); // Show the specific error from the server
            }
        } catch (e) {
            alert("An unexpected network error occurred.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-slate-50">
            <Header />

            <div className="max-w-4xl mx-auto px-6 py-12">
                <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Plan Your Trip</h1>
                <p className="text-slate-500 mb-8">AI-curated itineraries tailored to your unique tastes.</p>

                {/* Input Form */}
                <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 p-8 border border-slate-100 mb-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Where to?</label>
                            <div className="relative">
                                <Map className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="e.g. Kyoto, Japan"
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Duration (Days)</label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
                                <input
                                    type="number"
                                    min={1}
                                    max={14}
                                    value={days}
                                    onChange={(e) => setDays(parseInt(e.target.value))}
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2 mb-8">
                        <label className="text-sm font-bold text-slate-700">Interests (Optional)</label>
                        <div className="relative">
                            <Sparkles className="absolute left-3 top-3 text-indigo-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="e.g. History, Food, Hiking, Anime"
                                value={interests}
                                onChange={(e) => setInterests(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
                            />
                        </div>
                    </div>

                    <button
                        onClick={handlePlan}
                        disabled={loading || !destination}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl py-4 font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : "Generate Itinerary ✨"}
                    </button>
                </div>

                {/* Itinerary Result */}
                {itinerary && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 md:p-12"
                    >
                        <div className="prose prose-lg prose-indigo max-w-none">
                            <ReactMarkdown>{itinerary}</ReactMarkdown>
                        </div>
                    </motion.div>
                )}

            </div>
        </main>
    );
}
