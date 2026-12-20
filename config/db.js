import mongoose from "mongoose";

const cached = globalThis.mongoose ??= { conn: null, promise: null };

export default async function connectDB() {
  if (cached.conn) return cached.conn;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is required to sync users");

  cached.promise ??= mongoose.connect(uri, {
    dbName: "quickcart",
    bufferCommands: false,
  });
  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    cached.promise = null;
    throw error;
  }
}
