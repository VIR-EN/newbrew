import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB;

if (!uri) {
    throw new Error("Missing MONGODB_URI in .env.local");
}

if (!dbName) {
    throw new Error("Missing MONGODB_DB in .env.local");
}

// Safe because we checked above
let client: MongoClient | null = null;
let clientPromise: Promise<MongoClient> | null = null;

export async function getDb(): Promise<Db> {
    if (!client) {
        client = new MongoClient(uri!);  // <-- FIX 1: Non-null assertion
        clientPromise = client.connect();
    }

    return (await clientPromise!)  // <-- FIX 2: Non-null assertion
        .db(dbName);
}
