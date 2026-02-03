import { LayoutDashboard, FileText, CheckSquare, Settings } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import clsx from "clsx";

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/" },
    { icon: FileText, label: "Citations", path: "/citations" },
    { icon: CheckSquare, label: "Tasks", path: "/tasks" }, // Global Sync Module
    { icon: Settings, label: "Settings", path: "/settings" },
];

export default function Sidebar() {
    const location = useLocation();

    return (
        <div className="w-64 h-screen fixed left-0 top-0 bg-brand-dark text-white flex flex-col border-r border-gray-800">
            {/* TOP AREA */}
            <div className="h-16 flex items-center px-6 border-b border-gray-800">
                <h1 className="text-2xl font-heading text-brand-primary tracking-wider">
                    CITATION<span className="text-white">APP</span>
                </h1>
            </div>

            {/* MIDDLE AREA - NAVIGATION */}
            <nav className="flex-1 py-6 px-3 space-y-1">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={clsx(
                                "flex items-center gap-3 px-3 py-3 rounded-lg transition-colors text-sm font-medium",
                                isActive
                                    ? "bg-gray-800 text-brand-primary"
                                    : "text-gray-400 hover:text-brand-primary hover:bg-gray-900"
                            )}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* BOTTOM AREA */}
            <div className="p-4 border-t border-gray-800">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-xs text-gray-500 font-mono">SYSTEM ONLINE</span>
                </div>
            </div>
        </div>
    );
}
