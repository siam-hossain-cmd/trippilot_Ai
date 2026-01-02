'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Search, Plane, MapPin } from 'lucide-react';
import { generateVisaExplanation } from '@/app/actions';
import ReactMarkdown from 'react-markdown';

export default function VisaSearch() {
    const [nationality, setNationality] = useState('Bangladesh');
    const [destination, setDestination] = useState('France');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = async () => {
        if (!nationality || !destination) return;

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await generateVisaExplanation(nationality, destination);
            if (response.error) {
                setError(response.error);
            } else if (response.markdown) {
                setResult(response.markdown);
            }
        } catch (e) {
            setError("An unexpected error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto p-4 space-y-8">
            {/* Search Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20"
            >
                <div className="grid grid-cols-1 md:grid-cols-[1fr,1fr,auto] gap-4 items-end">

                    {/* Nationality Input */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-500 flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-indigo-500" />
                            I am a citizen of
                        </label>
                        <select
                            value={nationality}
                            onChange={(e) => setNationality(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-lg font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                        >
                            <option value="Bangladesh">Bangladesh</option>
                            <option value="United States">United States</option>
                            {/* Add more for demo if needed */}
                        </select>
                    </div>

                    {/* Destination Input */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-500 flex items-center gap-2">
                            <Plane className="w-4 h-4 text-indigo-500" />
                            I want to go to
                        </label>
                        <select
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-lg font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                        >
                            <option value="France">France</option>
                            <option value="Japan">Japan</option>
                        </select>
                    </div>

                    {/* Search Button */}
                    <button
                        onClick={handleSearch}
                        disabled={loading}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-8 py-4 font-bold text-lg shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
                    >
                        {loading ? (
                            <Loader2 className="w-6 h-6 animate-spin" />
                        ) : (
                            <>
                                Check Visa
                                <Search className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 flex items-center gap-2"
                    >
                        ⚠️ {error}
                    </motion.div>
                )}
            </motion.div>

            {/* Result Section */}
            {result && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 overflow-hidden"
                >
                    <div className="prose prose-lg max-w-none prose-headings:text-indigo-900 prose-p:text-slate-600 prose-strong:text-slate-900 prose-li:text-slate-600">
                        <ReactMarkdown>{result}</ReactMarkdown>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                        <p className="text-sm text-slate-400 font-medium">
                            Official Data Verified by VisaVoyage System • AI Explanation Only
                        </p>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
