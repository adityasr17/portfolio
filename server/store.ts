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

function mongoStore(uri: string): MessageStore {
  let client: import('mongodb').MongoClient | undefined

  // Keep the homepage and Render's health check independent of driver startup.
  async function messages() {
    const { MongoClient } = await import('mongodb')
    client ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5000 })
    return client.db(process.env.MONGODB_DB || 'portfolio').collection<Message>('messages')
  }

  return {
    async insert(message) {
      const collection = await messages()
      await collection.insertOne({ ...message })
    },
    async recent() {
      const collection = await messages()
      return collection.find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(100).toArray()
    },
    async close() { await client?.close() },
  }
}

export async function openStore(
  uri = process.env.MONGODB_URI,
  filename = '.data/contact.sqlite',
): Promise<MessageStore> {
  if (uri) return mongoStore(uri)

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
