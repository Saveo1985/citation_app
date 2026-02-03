import { useState } from "react";
import Layout from "../components/layout/Layout";
import { COLLECTIONS } from "../lib/constants";
import { deleteDocument, fetchCollection } from "../lib/db";
import { Shield, Database, Trash2, Info } from "lucide-react";

export default function Settings() {
    const [isClearing, setIsClearing] = useState(false);

    // DEV TOOL: Clear all data
    const handleNukeData = async () => {
        const confirmation = prompt("TYPE 'DELETE' to confirm wiping all Citations and Tasks from this app ID.");
        if (confirmation !== "DELETE") return;

        setIsClearing(true);
        try {
            // Fetch all IDs
            const tasks = await fetchCollection(COLLECTIONS.TASKS);
            const citations = await fetchCollection(COLLECTIONS.CITATIONS);

            // Delete loops
            const deletePromises = [
                ...tasks.map((t: any) => deleteDocument(COLLECTIONS.TASKS, t.id)),
                ...citations.map((c: any) => deleteDocument(COLLECTIONS.CITATIONS, c.id))
            ];

            await Promise.all(deletePromises);
            alert("System purged. All data removed.");
            window.location.reload();
        } catch (error) {
            console.error("Purge failed:", error);
            alert("Error during purge sequence.");
        } finally {
            setIsClearing(false);
        }
    };

    return (
        <Layout title="System Configuration">
            <div className="max-w-3xl space-y-8">

                {/* APP IDENTITY */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center gap-3 mb-4 text-brand-dark">
                        <Info className="text-brand-primary" />
                        <h2 className="text-xl font-heading">Application Identity</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">App ID (Firestore Root)</label>
                            <div className="p-3 bg-gray-100 rounded text-sm font-mono text-gray-700 break-all">
                                2h_web_solutions_citation_app_v1
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Client</label>
                            <div className="p-3 bg-gray-100 rounded text-sm font-medium text-gray-700">
                                2H Web Solutions
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Environment</label>
                            <div className="p-3 bg-gray-100 rounded text-sm font-medium text-gray-700">
                                Production (Vercel)
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Version</label>
                            <div className="p-3 bg-gray-100 rounded text-sm font-medium text-gray-700">
                                v1.0.0 (Stable)
                            </div>
                        </div>
                    </div>
                </div>

                {/* DANGER ZONE */}
                <div className="bg-red-50 p-6 rounded-lg border border-red-100">
                    <div className="flex items-center gap-3 mb-4 text-red-800">
                        <Shield size={24} />
                        <h2 className="text-xl font-heading">Danger Zone</h2>
                    </div>
                    <p className="text-sm text-red-700 mb-6">
                        These actions are irreversible. Proceed with caution.
                    </p>

                    <div className="flex items-center justify-between bg-white p-4 rounded border border-red-200">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-red-100 rounded-full text-red-600">
                                <Database size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900">Purge Database</h4>
                                <p className="text-xs text-gray-500">Delete all tasks and citations.</p>
                            </div>
                        </div>
                        <button
                            onClick={handleNukeData}
                            disabled={isClearing}
                            className="px-4 py-2 bg-red-600 text-white text-sm font-bold rounded hover:bg-red-700 disabled:opacity-50 flex items-center gap-2"
                        >
                            <Trash2 size={16} />
                            {isClearing ? "Purging..." : "Delete All Data"}
                        </button>
                    </div>
                </div>

            </div>
        </Layout>
    );
}
