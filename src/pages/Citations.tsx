import { useState, useEffect } from "react";
import Layout from "../components/layout/Layout";
import { fetchCollection, addToCollection, deleteDocument } from "../lib/db";
import { COLLECTIONS } from "../lib/constants";
import type { Citation } from "../types";
import { Plus, Trash2, ExternalLink, AlertCircle, CheckCircle, Clock } from "lucide-react";

export default function Citations() {
    const [citations, setCitations] = useState<Citation[]>([]);
    const [loading, setLoading] = useState(true);

    // Form State
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formData, setFormData] = useState({
        businessName: "",
        directory: "",
        listingUrl: "",
        status: "pending" as const
    });

    // Load Data
    const loadData = async () => {
        try {
            const data = await fetchCollection(COLLECTIONS.CITATIONS);
            setCitations(data as Citation[]);
        } catch (error) {
            console.error("Error loading citations:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // Handle Submit
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.businessName || !formData.directory) return;

        await addToCollection(COLLECTIONS.CITATIONS, formData);
        setIsFormOpen(false);
        setFormData({ businessName: "", directory: "", listingUrl: "", status: "pending" });
        loadData();
    };

    // Handle Delete
    const handleDelete = async (id: string) => {
        if (confirm("Remove this citation record?")) {
            await deleteDocument(COLLECTIONS.CITATIONS, id);
            loadData();
        }
    };

    // Status Badge Helper
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'live': return <span className="flex items-center gap-1 text-green-700 bg-green-100 px-2 py-1 rounded text-xs font-bold uppercase"><CheckCircle size={12} /> Live</span>;
            case 'issue': return <span className="flex items-center gap-1 text-red-700 bg-red-100 px-2 py-1 rounded text-xs font-bold uppercase"><AlertCircle size={12} /> Issue</span>;
            default: return <span className="flex items-center gap-1 text-yellow-700 bg-yellow-100 px-2 py-1 rounded text-xs font-bold uppercase"><Clock size={12} /> Pending</span>;
        }
    };

    return (
        <Layout title="Citation Manager">
            {/* HEADER ACTIONS */}
            <div className="flex justify-between items-center mb-6">
                <div className="text-gray-500 text-sm">
                    Tracking <strong className="text-gray-900">{citations.length}</strong> directories
                </div>
                <button
                    onClick={() => setIsFormOpen(!isFormOpen)}
                    className="bg-brand-primary text-brand-dark px-4 py-2 rounded-md font-bold text-sm hover:brightness-110 transition-all flex items-center gap-2"
                >
                    <Plus size={18} />
                    {isFormOpen ? "Cancel" : "New Citation"}
                </button>
            </div>

            {/* ADD FORM (CONDITIONAL) */}
            {isFormOpen && (
                <div className="bg-white p-6 rounded-lg shadow-md mb-6 border border-gray-200 animate-in fade-in slide-in-from-top-4">
                    <h3 className="font-heading text-lg mb-4">Add New Listing</h3>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            className="p-2 border rounded"
                            placeholder="Business Name"
                            value={formData.businessName}
                            onChange={e => setFormData({ ...formData, businessName: e.target.value })}
                            required
                        />
                        <input
                            className="p-2 border rounded"
                            placeholder="Directory (e.g. Yelp)"
                            value={formData.directory}
                            onChange={e => setFormData({ ...formData, directory: e.target.value })}
                            required
                        />
                        <input
                            className="p-2 border rounded"
                            placeholder="Listing URL"
                            value={formData.listingUrl}
                            onChange={e => setFormData({ ...formData, listingUrl: e.target.value })}
                        />
                        <select
                            className="p-2 border rounded"
                            value={formData.status}
                            onChange={e => setFormData({ ...formData, status: e.target.value as any })}
                        >
                            <option value="pending">Pending</option>
                            <option value="live">Live</option>
                            <option value="issue">Issue</option>
                        </select>
                        <button type="submit" className="col-span-full bg-brand-dark text-white p-2 rounded hover:bg-gray-800">
                            Save Record
                        </button>
                    </form>
                </div>
            )}

            {/* DATA TABLE */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-gray-500">Loading directory data...</div>
                ) : citations.length === 0 ? (
                    <div className="p-12 text-center text-gray-400">
                        No citations found. Start by adding one.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase font-medium">
                                <tr>
                                    <th className="px-6 py-4">Business</th>
                                    <th className="px-6 py-4">Directory</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Link</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {citations.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">{item.businessName}</td>
                                        <td className="px-6 py-4 text-gray-600">{item.directory}</td>
                                        <td className="px-6 py-4">{getStatusBadge(item.status)}</td>
                                        <td className="px-6 py-4">
                                            {item.listingUrl && (
                                                <a href={item.listingUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
                                                    View <ExternalLink size={14} />
                                                </a>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button onClick={() => handleDelete(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </Layout>
    );
}
