// types/book.ts

export interface Author {
    id: number;
    name: string;
}

export interface Rating {
    average: number;
}

export interface Book {
    id: number;
    title: string;
    subtitle?: string;
    image?: string;
    authors: Author[];
    rating?: Rating;
}

// This matches the raw BigBookAPI response shape
// (books is an array of arrays)
export interface SearchBooksResponse {
    available: number;
    number: number;
    offset: number;
    books: Book[][];
}
