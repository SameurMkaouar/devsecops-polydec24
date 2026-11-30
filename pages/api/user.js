// This file contains intentional security vulnerabilities for testing purposes
// DO NOT use this code in production

import { Client } from "pg";

export default async function handler(req, res) {
  const client = new Client({
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

  const userId = Number(req.query.id);

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: "Invalid user ID" });
  }

  try {
    await client.connect();

    const result = await client.query({
      name: "get-user-by-id",
      text: "SELECT * FROM users WHERE id = $1",
      values: [userId],
    });

    res.status(200).json({ user: result.rows[0] });
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  } finally {
    await client.end();
  }
}
