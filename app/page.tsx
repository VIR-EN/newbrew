"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
    const router = useRouter();
    const [query, setQuery] = useState("");

    const handleSearch = (e: any) => {
        e.preventDefault();
        router.push(`/search?q=${encodeURIComponent(query)}`);
    };

    return (
        <div className="h-screen flex flex-col items-center justify-center">
            <h1 className="text-5xl font-bold mb-4">BookBrew</h1>
            <form onSubmit={handleSearch} className="w-full max-w-md">
                <input
                    className="w-full border p-3 rounded"
                    placeholder="Search books..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </form>
        </div>
    );
}
