// server/src/db/connect.js
import { MongoClient } from 'mongodb';

let db = null;

export const connectDB = async (uri) => {
  if (db) return db;
  const client = new MongoClient(uri);
  await client.connect();
  db = client.db('army_complaints');
  return db;
};

export const getDb = () => {
  if (!db) throw new Error('Database not initialized');
  return db;
};