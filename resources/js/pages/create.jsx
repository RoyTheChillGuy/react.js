import { Head, useForm } from "@inertiajs/react";

export default function Create() {
    const { data, setData, post, errors, processing } = useForm({
        body: "",
    });
    function submit(e) {
        e.preventDefault();
        post("/posts");
    }

    console.log(errors);

    return (
        <>
            <Head title="Create" />

            <h2 className=" text-4xl font-bold text-white mb-6">Create Post</h2>

            <div className="w-1/2 mx-auto">
                <form onSubmit={submit}>
                    <textarea
                        rows="10"
                        value={data.body}
                        onChange={(e) => setData("body", e.target.value)}
                        className="w-full p-3 rounded-md bg-[#0f172a] border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    ></textarea>

                    {errors.body && (
                        <div className="text-red-400 mt-2">{errors.body}</div>
                    )}

                    <button
                        type="submit"
                        className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md"
                        disabled={processing}
                    >
                        {processing ? "Creating..." : "Create Post"}
                    </button>
                </form>
            </div>
        </>
    );
}
