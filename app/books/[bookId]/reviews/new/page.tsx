"use client";

import { useParams, useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function NewReviewPage() {
    const { bookId } = useParams();
    const title = useSearchParams().get("title");
    const router = useRouter();

    const [name, setName] = useState("");
    const [rating, setRating] = useState(5);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: any) {
        e.preventDefault();
        setLoading(true);

        await fetch(`/api/books/${bookId}/reviews`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, rating, text }),
        });

        router.push(`/books/${bookId}/reviews?title=${encodeURIComponent(title!)}`);
    }

    return (
        <div className="p-6 max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">Write a Review for {title}</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    className="border p-2 w-full"
                    placeholder="Your name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="number"
                    min="1"
                    max="5"
                    className="border p-2 w-20"
                    required
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                />

                <textarea
                    className="border p-2 w-full h-32"
                    placeholder="Write your review..."
                    required
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                <button className="bg-blue-600 text-white px-4 py-2 rounded">
                    {loading ? "Submitting..." : "Submit Review"}
                </button>
            </form>
        </div>
    );
}
