// lib/bigbook.ts
import type { Book, SearchBooksResponse } from "@/types/book";

const BIGBOOK_URL = "https://api.bigbookapi.com/search-books";

export async function searchBooks(query: string): Promise<Book[]> {
    const API_KEY = process.env.BIGBOOK_API_KEY;

    if (!API_KEY) {
        throw new Error("Missing BIGBOOK_API_KEY in environment variables");
    }

    // Build the URL with query params
    const url = new URL(BIGBOOK_URL);
    url.searchParams.set("query", query);
    url.searchParams.set("api-key", API_KEY);

    // Optional: you can tweak these if you like
    url.searchParams.set("number", "10");
    url.searchParams.set("group-results", "true");

    const res = await fetch(url.toString(), {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        // avoid caching during development
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error(`BigBookAPI returned status ${res.status}`);
    }

    const raw: SearchBooksResponse = await res.json();

    // BigBookAPI returns nested book groups -> [ [book1, ed2], [book2], ... ]
    // We flatten that into a single array like in your working JSON
    const flatBooks: Book[] = raw.books.flatMap((group) => group);

    return flatBooks;
}
