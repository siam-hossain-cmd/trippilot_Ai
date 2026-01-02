
import Link from 'next/link';
import { fetchAllRulesAction, deleteVisaRuleAction } from '@/app/actions';
import { Trash2, Plus, Plane } from 'lucide-react';

export default async function AdminDashboard() {
    const rules = await fetchAllRulesAction();

    return (
        <div className="min-h-screen bg-slate-50 p-8">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-indigo-600 p-2 rounded-lg text-white">
                            <Plane className="w-6 h-6" />
                        </div>
                        <h1 className="text-3xl font-bold text-slate-900">Visa Rules Database</h1>
                    </div>
                    <Link
                        href="/admin/add"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        Add New Rule
                    </Link>
                </div>

                {/* Table Card */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-slate-600 text-sm uppercase tracking-wider">Passport</th>
                                <th className="px-6 py-4 font-semibold text-slate-600 text-sm uppercase tracking-wider">Destination</th>
                                <th className="px-6 py-4 font-semibold text-slate-600 text-sm uppercase tracking-wider">Visa Required</th>
                                <th className="px-6 py-4 font-semibold text-slate-600 text-sm uppercase tracking-wider">Type</th>
                                <th className="px-6 py-4 font-semibold text-slate-600 text-sm uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {rules.map((rule) => (
                                <tr key={rule.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900">{rule.passport_nationality}</td>
                                    <td className="px-6 py-4 text-slate-600">{rule.destination_country}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${rule.visa_required === 'YES'
                                                ? 'bg-amber-100 text-amber-800'
                                                : 'bg-emerald-100 text-emerald-800'
                                            }`}>
                                            {rule.visa_required}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600">{rule.visa_type}</td>
                                    <td className="px-6 py-4 text-right">
                                        <form action={async () => {
                                            'use server';
                                            await deleteVisaRuleAction(rule.id);
                                        }}>
                                            <button className="text-rose-500 hover:text-rose-700 p-2 hover:bg-rose-50 rounded-lg transition-colors" title="Delete Rule">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </form>
                                    </td>
                                </tr>
                            ))}
                            {rules.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                                        No visa rules found. Add one to get started.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
