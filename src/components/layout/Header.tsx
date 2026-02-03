export default function Header({ title }: { title: string }) {
    return (
        <header className="h-16 bg-white border-b border-gray-200 fixed top-0 left-64 right-0 z-10 px-8 flex items-center justify-between">
            <h2 className="text-xl font-heading text-gray-800">{title}</h2>
            <div className="flex items-center gap-4">
                {/* Placeholder for User Profile */}
                <div className="w-8 h-8 rounded-full bg-brand-dark flex items-center justify-center text-brand-primary text-xs font-bold">
                    2H
                </div>
            </div>
        </header>
    );
}
