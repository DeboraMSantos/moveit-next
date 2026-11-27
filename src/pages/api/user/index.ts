import type { NextApiRequest, NextApiResponse } from "next";
import { getDb } from "../../../lib/mongodb";

export async function getRanking() {
  const db = await getDb();
  const users = await db
    .collection("users")
    .find({}, { projection: { _id: 0 } })
    .sort({ totalExperience: -1 })
    .toArray();
  return users;
}

export default async function handler(request: NextApiRequest, response: NextApiResponse) {
  try {
    if (request.method === "POST") {
      const { level, email, totalExperience, challengesCompleted, photo, name } = request.body;

      if (!email) {
        return response.status(400).json({ success: false, error: "email é obrigatório" });
      }

      const db = await getDb();
      await db.collection("users").updateOne(
        { email },
        { $set: { level, totalExperience, challengesCompleted, photo, name, email } },
        { upsert: true }
      );

      return response.status(201).json({ success: true });
    }

    if (request.method === "GET") {
      const users = await getRanking();
      return response.status(200).json({ success: true, users });
    }

    return response.status(405).json({ success: false, message: "Método não permitido" });
  } catch (e) {
    console.error("Erro na API /api/user", e);
    return response.status(500).json({ success: false });
  }
}
