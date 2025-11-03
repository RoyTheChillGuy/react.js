import { Link } from "@inertiajs/react";

export default function Layout({ children }) {
    return (
        <>
            <div className="min-h-screen bg-[#0f172a] text-white font-sans">
                {/* Navbar */}
                <header className="bg-[#1e293b]/90 backdrop-blur border-b border-gray-700 sticky top-0 z-50">
                    <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
                        <div className="text-2xl font-bold text-white select-none">
                            React.JS
                        </div>
                        <div className="flex gap-6 text-sm font-medium">
                            <Link
                                href="/"
                                className="nav-link hover:text-blue-400 transition-colors duration-200"
                            >
                                Home
                            </Link>
                            <Link
                                href="/posts/create"
                                className="nav-link hover:text-blue-400 transition-colors duration-200"
                            >
                                Create
                            </Link>
                        </div>
                    </nav>
                </header>

                <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
            </div>
        </>
    );
}
