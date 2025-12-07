"use client";

import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function ReviewsPage() {
    const { bookId } = useParams();
    const title = useSearchParams().get("title");

    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const res = await fetch(`/api/books/${bookId}/reviews`);
            const data = await res.json();
            setReviews(data.reviews);
            setLoading(false);
        }

        load();
    }, [bookId]);

    if (loading) return <p>Loading...</p>;

    return (
        <div className="p-6 max-w-3xl mx-auto">
            <button
                onClick={() => window.history.back()}
                className="text-blue-600 underline mb-4"
            >
                ← Back
            </button>

            <h1 className="text-3xl font-bold mt-4">Reviews for {title}</h1>

            <Link
                href={`/books/${bookId}/reviews/new?title=${encodeURIComponent(title!)}`}
                className="text-blue-600 underline block mt-2"
            >
                Write a Review
            </Link>

            <div className="mt-6">
                {reviews.length === 0 && <p>No reviews yet.</p>}

                {reviews.map((r: any) => (
                    <div key={r._id} className="border p-4 my-3 rounded">
                        <h3 className="font-bold">{r.name}</h3>
                        <p>Rating: {r.rating}/5</p>
                        <p>{r.text}</p>
                        <p className="text-sm text-gray-600">
                            {new Date(r.createdAt).toLocaleString()}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
