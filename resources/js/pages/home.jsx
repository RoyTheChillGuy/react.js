import React from "react";
import { Head, Link, usePage } from "@inertiajs/react";

export default function Home({ posts }) {
    const items = posts.data || [];
    const links = posts.links || [];
    const { component, props } = usePage();
    const flash = props.flash || {}; // ⬅️ tambahkan ini
    const [flashMsg, setFlashMsg] = React.useState(flash.message || null);

    React.useEffect(() => {
        if (flashMsg) {
            const timer = setTimeout(() => setFlashMsg(null), 2000);
            return () => clearTimeout(timer);
        }
    }, [flashMsg]);

    return (
        <>
            <Head title={component} />

            <h2 className="text-4xl font-bold text-white mb-6">Hello</h2>
            {flashMsg && (
                <div className="mb-4 p-4 bg-red-500 text-white rounded-md">
                    {flashMsg}
                </div>
            )}

            {flash.success && (
                <div className="mb-4 p-4 bg-green-500 text-white rounded-md">
                    {flash.success}
                </div>
            )}
            

            <div>
                {items.map((post) => (
                    <div key={post.id} className="mb-6">
                        <h3 className="text-2xl font-semibold">{post.title}</h3>
                        <div className="text-sm text-slate-400">
                            <span>Posted on: </span>
                            <span>
                                {new Date(post.created_at).toLocaleString()}
                            </span>
                        </div>
                        <p className="mt-2 text-gray-300">{post.body}</p>
                        <Link href={`/posts/${post.id}`} className="text-link">
                            Read more...
                        </Link>
                    </div>
                ))}
            </div>

            <div className="py-6 flex flex-wrap items-center gap-2">
                {links.map((link, index) =>
                    link.url ? (
                        <Link
                            key={index}
                            href={link.url}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={`px-3 py-1 rounded ${
                                link.active
                                    ? "bg-blue-500 text-white font-semibold"
                                    : "bg-gray-700 hover:bg-gray-600"
                            }`}
                        />
                    ) : (
                        <span
                            key={index}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className="px-3 py-1 text-gray-500"
                        />
                    )
                )}
            </div>
        </>
    );
}
