import type { NextApiRequest, NextApiResponse } from "next";
import { getDb } from "../../../lib/mongodb";

export default async function handler(request: NextApiRequest, response: NextApiResponse) {
  if (request.method !== "GET") {
    return response.status(405).json({ success: false, message: "Método não permitido" });
  }

  const { email } = request.query;
  try {
    const db = await getDb();
    const user = await db
      .collection("users")
      .findOne({ email: String(email) }, { projection: { _id: 0 } });
    return response.status(200).json({ success: true, user: user || {} });
  } catch (e) {
    console.error("Erro na API /api/user/[email]", e);
    return response.status(500).json({ success: false });
  }
}
