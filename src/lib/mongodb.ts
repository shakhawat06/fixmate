import { MongoClient, type Db } from "mongodb"

const globalForMongo = globalThis as typeof globalThis & {
  _fixmateMongoClient?: Promise<MongoClient>
}

/**
 * Returns the shared FixMate database handle. The client promise is cached on
 * `globalThis` so hot reloads in development don't open a new connection pool.
 */
export async function getDb(): Promise<Db> {
  const uri = process.env.MONGO_DB_CLIENT
  if (!uri) {
    throw new Error("MONGO_DB_CLIENT environment variable is not set")
  }

  if (!globalForMongo._fixmateMongoClient) {
    globalForMongo._fixmateMongoClient = new MongoClient(uri).connect()
  }

  const client = await globalForMongo._fixmateMongoClient
  return client.db("fixmate")
}
