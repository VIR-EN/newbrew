import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongo";

export async function GET(
    _req: Request,
    context: { params: Promise<{ bookId: string }> }
) {
    const { bookId } = await context.params;
    const numericId = Number(bookId);

    const db = await getDb();
    const reviews = await db
        .collection("reviews")
        .find({ bookId: numericId })
        .sort({ createdAt: -1 })
        .toArray();

    return NextResponse.json({ reviews });
}

export async function POST(
    req: Request,
    context: { params: Promise<{ bookId: string }> }
) {
    try {
        const { bookId } = await context.params;
        const numericId = Number(bookId);

        const { name, rating, text } = await req.json();

        if (!name || !rating || !text) {
            return NextResponse.json(
                { error: "Missing fields" },
                { status: 400 }
            );
        }

        const db = await getDb();
        const review = {
            bookId: numericId,
            name,
            rating,
            text,
            createdAt: new Date(),
        };

        await db.collection("reviews").insertOne(review);

        return NextResponse.json({ success: true });
    } catch (err: any) {
        return NextResponse.json(
            { error: err.message ?? "Server error" },
            { status: 500 }
        );
    }
}
