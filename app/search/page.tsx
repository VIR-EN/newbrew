"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function SearchPage() {
    const searchParams = useSearchParams();
    const q = searchParams.get("q");

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            if (!q) return;
            const res = await fetch(`/api/books?q=${encodeURIComponent(q)}`);
            const data = await res.json();
            setBooks(data.books || []);
            setLoading(false);
        }
        load();
    }, [q]);

    if (loading) return <h1 className="text-center mt-20">Loading...</h1>;

    return (
        <div className="max-w-4xl mx-auto p-6">
            {books.map((b: any) => (
                <div key={b.id} className="border p-4 mb-4 rounded bg-[#EFE9E3]">
                    <h2 className="text-xl font-bold text-[#4b3621]">{b.title}</h2>

                    <div className="flex gap-6 mt-3">

                        {/* View Reviews */}
                        <Link
                            href={`/books/${b.id}/reviews?title=${encodeURIComponent(b.title)}`}
                            className="text-blue-600 underline hover:text-blue-800"
                        >
                            View Reviews
                        </Link>

                        {/* Write a Review */}
                        <Link
                            href={`/books/${b.id}/reviews/new?title=${encodeURIComponent(b.title)}`}
                            className="text-green-700 underline hover:text-green-900"
                        >
                            Write a Review
                        </Link>

                    </div>
                </div>
            ))}
        </div>
    );
}
