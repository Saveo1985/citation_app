import { useState, useEffect } from "react";
import Layout from "../components/layout/Layout";
import { fetchCollection } from "../lib/db";
import { COLLECTIONS } from "../lib/constants";
import type { Citation, Task } from "../types";
import {
    BarChart3,
    CheckCircle,
    AlertCircle,
    Clock,
    ListTodo,
    ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
    const [stats, setStats] = useState({
        total: 0,
        live: 0,
        pending: 0,
        issues: 0,
        tasksOpen: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadStats = async () => {
            try {
                // Parallel fetching for speed
                const [citationsData, tasksData] = await Promise.all([
                    fetchCollection(COLLECTIONS.CITATIONS),
                    fetchCollection(COLLECTIONS.TASKS)
                ]);

                const citations = citationsData as Citation[];
                const tasks = tasksData as Task[];

                setStats({
                    total: citations.length,
                    live: citations.filter(c => c.status === 'live').length,
                    pending: citations.filter(c => c.status === 'pending').length,
                    issues: citations.filter(c => c.status === 'issue').length,
                    tasksOpen: tasks.filter(t => t.status !== 'done').length
                });
            } catch (error) {
                console.error("Dashboard sync failed:", error);
            } finally {
                setLoading(false);
            }
        };

        loadStats();
    }, []);

    // Helper for Stat Cards
    const StatCard = ({ title, value, icon: Icon, colorClass, bgClass }: any) => (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
                <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">{title}</p>
                <h3 className="text-3xl font-heading font-bold mt-1 text-gray-900">{loading ? "-" : value}</h3>
            </div>
            <div className={`p-3 rounded-full ${bgClass} ${colorClass}`}>
                <Icon size={24} />
            </div>
        </div>
    );

    return (
        <Layout title="System Overview">
            {/* METRICS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="Total Listings"
                    value={stats.total}
                    icon={BarChart3}
                    colorClass="text-brand-primary"
                    bgClass="bg-gray-900"
                />
                <StatCard
                    title="Live Status"
                    value={stats.live}
                    icon={CheckCircle}
                    colorClass="text-green-600"
                    bgClass="bg-green-50"
                />
                <StatCard
                    title="Pending"
                    value={stats.pending}
                    icon={Clock}
                    colorClass="text-yellow-600"
                    bgClass="bg-yellow-50"
                />
                <StatCard
                    title="Issues"
                    value={stats.issues}
                    icon={AlertCircle}
                    colorClass="text-red-600"
                    bgClass="bg-red-50"
                />
            </div>

            {/* QUICK ACTIONS & WIDGETS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* ACTION CENTER */}
                <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                    <h3 className="font-heading text-lg mb-4 text-gray-800">Quick Actions</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Link to="/citations" className="p-4 border border-gray-200 rounded-lg hover:border-brand-primary hover:bg-gray-50 transition-all group">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-bold text-gray-700 group-hover:text-brand-dark">Add New Citation</span>
                                <ArrowRight size={18} className="text-gray-400 group-hover:text-brand-primary" />
                            </div>
                            <p className="text-sm text-gray-500">Register a new directory listing manually.</p>
                        </Link>

                        <Link to="/tasks" className="p-4 border border-gray-200 rounded-lg hover:border-brand-primary hover:bg-gray-50 transition-all group">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-bold text-gray-700 group-hover:text-brand-dark">Create Task</span>
                                <ArrowRight size={18} className="text-gray-400 group-hover:text-brand-primary" />
                            </div>
                            <p className="text-sm text-gray-500">Assign a system task or reminder.</p>
                        </Link>
                    </div>
                </div>

                {/* SYSTEM STATUS */}
                <div className="bg-brand-dark text-white rounded-lg shadow-md p-6 relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="font-heading text-brand-primary text-xl mb-2">System Status</h3>
                        <div className="flex items-center gap-2 mb-6">
                            <span className="flex h-3 w-3 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-primary"></span>
                            </span>
                            <span className="text-sm font-medium text-gray-300">Operational</span>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                                <span className="text-sm text-gray-400 flex items-center gap-2"><ListTodo size={16} /> Open Tasks</span>
                                <span className="font-mono font-bold text-brand-primary text-lg">{stats.tasksOpen}</span>
                            </div>
                            <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                                <span className="text-sm text-gray-400">Database</span>
                                <span className="text-xs bg-gray-800 px-2 py-1 rounded text-green-400">Connected</span>
                            </div>
                            <div className="flex items-center justify-between pt-2">
                                <span className="text-sm text-gray-400">App Version</span>
                                <span className="text-xs text-gray-500">v1.0.0</span>
                            </div>
                        </div>
                    </div>

                    {/* Decorative Background Element */}
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-primary opacity-5 rounded-full blur-3xl"></div>
                </div>

            </div>
        </Layout>
    );
}
