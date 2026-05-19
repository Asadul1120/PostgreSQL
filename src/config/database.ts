import "dotenv/config";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set in your .env file");
}

export const pool = new Pool({
  connectionString,
});

export const connectDb = async () => {
  try {
    await pool.connect();
    console.log("Connected to database");
  } catch (error) {
    console.log(error);
  }
};

