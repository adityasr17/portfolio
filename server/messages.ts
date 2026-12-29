import { openStore } from './store.js'

const store = await openStore()
try {
  const messages = await store.recent()
  if (!messages.length) console.log('Your inbox is empty.')
  for (const message of messages) console.log(JSON.stringify(message, null, 2))
} finally {
  await store.close()
}
