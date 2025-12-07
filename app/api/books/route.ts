// app/api/books/route.ts
import { NextResponse } from "next/server";
import { searchBooks } from "@/lib/bigbook";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const q = searchParams.get("q") ?? "";

        // If no query, just return empty list instead of error
        if (!q.trim()) {
            return NextResponse.json({ books: [] }, { status: 200 });
        }

        const books = await searchBooks(q.trim());

        // Exact shape your frontend expects: { books: [ ... ] }
        return NextResponse.json({ books }, { status: 200 });
    } catch (err: any) {
        console.error("GET /api/books error:", err);
        return NextResponse.json(
            { error: err.message ?? "Something went wrong" },
            { status: 500 }
        );
    }
}
