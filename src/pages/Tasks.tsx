import { useState, useEffect } from "react";
import Layout from "../components/layout/Layout";
import { fetchCollection, addToCollection, updateDocument, deleteDocument } from "../lib/db";
import { COLLECTIONS } from "../lib/constants";
import type { Task } from "../types";
import { Plus, Trash2, CheckCircle, Circle } from "lucide-react";
import clsx from "clsx";

export default function Tasks() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTask, setNewTask] = useState("");
    const [loading, setLoading] = useState(true);

    // Load Tasks
    const loadTasks = async () => {
        try {
            const data = await fetchCollection(COLLECTIONS.TASKS);
            // Sort by creation time (descending) manually if needed, or rely on query order later
            setTasks(data as Task[]);
        } catch (error) {
            console.error("Failed to load tasks:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

    // Add Task
    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTask.trim()) return;

        const taskData = {
            title: newTask,
            status: 'open',
            priority: 'medium',
        };

        await addToCollection(COLLECTIONS.TASKS, taskData);
        setNewTask("");
        loadTasks(); // Refresh list
    };

    // Toggle Status
    const toggleStatus = async (task: Task) => {
        const newStatus = task.status === 'done' ? 'open' : 'done';
        await updateDocument(COLLECTIONS.TASKS, task.id, { status: newStatus });
        loadTasks();
    };

    // Delete Task
    const handleDelete = async (id: string) => {
        if (!confirm("Delete this task?")) return;
        await deleteDocument(COLLECTIONS.TASKS, id);
        loadTasks();
    };

    return (
        <Layout title="Global Task Sync">
            {/* INPUT AREA */}
            <div className="bg-white p-6 rounded-lg shadow-sm mb-8 border border-gray-100">
                <form onSubmit={handleAdd} className="flex gap-4">
                    <input
                        type="text"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        placeholder="Enter new system task..."
                        className="flex-1 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary"
                    />
                    <button
                        type="submit"
                        className="bg-brand-dark text-white px-6 py-3 rounded-md font-medium hover:bg-gray-900 transition-colors flex items-center gap-2"
                    >
                        <Plus size={20} />
                        Add Task
                    </button>
                </form>
            </div>

            {/* TASK LIST */}
            {loading ? (
                <p className="text-gray-500">Syncing with database...</p>
            ) : (
                <div className="space-y-3">
                    {tasks.map((task) => (
                        <div
                            key={task.id}
                            className={clsx(
                                "flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border-l-4 transition-all",
                                task.status === 'done' ? "border-green-500 opacity-75" : "border-brand-primary"
                            )}
                        >
                            <div className="flex items-center gap-4">
                                <button onClick={() => toggleStatus(task)} className="text-gray-400 hover:text-brand-primary">
                                    {task.status === 'done' ? <CheckCircle className="text-green-500" /> : <Circle />}
                                </button>
                                <span className={clsx("font-medium", task.status === 'done' && "line-through text-gray-400")}>
                                    {task.title}
                                </span>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className={clsx(
                                    "text-xs px-2 py-1 rounded uppercase font-bold tracking-wider",
                                    task.status === 'done' ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                                )}>
                                    {task.status}
                                </span>
                                <button onClick={() => handleDelete(task.id)} className="text-gray-400 hover:text-red-500">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}

                    {tasks.length === 0 && (
                        <div className="text-center py-10 text-gray-400">
                            No tasks active. System idle.
                        </div>
                    )}
                </div>
            )}
        </Layout>
    );
}
