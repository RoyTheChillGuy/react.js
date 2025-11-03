import React from "react";
import { useForm, Link } from "@inertiajs/react";
import { useRoute } from "../../../vendor/tightenco/ziggy";

export default function Show({ post }) {
    const { delete: destroy } = useForm();
    const route = useRoute();

    function submit(e) {
        e.preventDefault();
        // use direct URL for destroy to avoid Ziggy config issues
        destroy(`/posts/${post.id}`);
    }

    return (
        <>
            <div className="mb-6">
                <div className="text-sm text-slate-400">
                    <span>Posted on: </span>
                    <span>{new Date(post.created_at).toLocaleString()}</span>
                </div>
                <p className="mt-2 text-gray-300">{post.body}</p>
                <div className="flex items-center justify-end gap-2">
                    <form onSubmit={submit}>
                        <button className="bg-red-500 hover:bg-red-400 duration-300 rounded-md text-sm px-4 py-1 text-white">
                            Delete  
                        </button>
                    </form>
                    <Link href={route ('posts.edit', post)} className="bg-yellow-500 hover:bg-yellow-400 duration-300 rounded-md text-sm px-4 py-1 text-white">
                        Update
                    </Link>
                </div>
            </div>
        </>
    );
}
