import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

export type Message = {
  name: string
  email: string
  message: string
  createdAt: string
}

export interface MessageStore {
  insert(message: Message): Promise<void>
  recent(): Promise<Message[]>
  close(): Promise<void>
}

export async function openStore(
  uri = process.env.MONGODB_URI,
  filename = '.data/contact.sqlite',
): Promise<MessageStore> {
  if (uri) {
    const { MongoClient } = await import('mongodb')
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 })
    // The driver connects on first use. The site can start while Atlas is provisioning.
    const db = client.db(process.env.MONGODB_DB || 'portfolio')
    const collection = db.collection<Message>('messages')
    return {
      async insert(message) { await collection.insertOne({ ...message }) },
      recent: () => collection.find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(100).toArray(),
      close: () => client.close(),
    }
  }

  const { DatabaseSync } = await import('node:sqlite')
  mkdirSync(dirname(filename), { recursive: true })
  const db = new DatabaseSync(filename)
  db.exec(`CREATE TABLE IF NOT EXISTS messages (
    name TEXT NOT NULL, email TEXT NOT NULL, message TEXT NOT NULL, createdAt TEXT NOT NULL
  )`)
  const save = db.prepare('INSERT INTO messages (name, email, message, createdAt) VALUES (?, ?, ?, ?)')
  const read = db.prepare('SELECT * FROM messages ORDER BY rowid DESC LIMIT 100')
  return {
    async insert({ name, email, message, createdAt }) { save.run(name, email, message, createdAt) },
    async recent() { return read.all() as Message[] },
    async close() { db.close() },
  }
}

export function openWebsiteStore(env: NodeJS.ProcessEnv = process.env) {
  // Render's local filesystem is ephemeral. Don't acknowledge a message there.
  if (env.RENDER === 'true' && !env.MONGODB_URI?.trim()) return null
  return openStore(env.MONGODB_URI?.trim() || '')
}
