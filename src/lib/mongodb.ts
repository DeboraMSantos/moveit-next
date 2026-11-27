import { MongoClient, Db } from "mongodb";

// Reaproveita a conexão entre requisições (importante na Vercel/serverless
// e no hot reload do `next dev`, para não abrir uma conexão nova a cada chamada).
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "A variável MONGODB_URI não está definida. Crie o arquivo .env.local (veja .env.example)."
    );
  }
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }
  return globalForMongo._mongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(process.env.MONGODB_DB || "moveit");
}
