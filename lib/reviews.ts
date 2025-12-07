// lib/reviews.ts
import { getDb } from "./mongo";

export interface Review {
    bookId: number;
    name: string;
    rating: number;
    text: string;
    createdAt: Date;   // <-- FIXED (now allowed)
}

export async function getReviewsByBookId(bookId: number): Promise<Review[]> {
    const db = await getDb();
    return db.collection<Review>("reviews")
        .find({ bookId })
        .sort({ createdAt: -1 })
        .toArray();
}

export async function addReview(review: Review): Promise<void> {
    const db = await getDb();
    await db.collection<Review>("reviews").insertOne(review);
}
