import { createServer } from 'node:http'
import express from 'express'
import { createApp } from './app.js'
import { openWebsiteStore } from './store.js'

const development = process.argv.includes('--dev')
const port = Number(process.env.PORT || 5173)
const onRender = process.env.RENDER === 'true'
const host = process.env.HOST || (onRender ? '0.0.0.0' : '127.0.0.1')
const store = await openWebsiteStore()
if (!store) console.warn('Contact storage disabled. Configure MONGODB_URI on Render.')
const app = createApp(store, onRender)
const server = createServer(app)

if (development) {
  const { createServer: createViteServer } = await import('vite')
  const vite = await createViteServer({ server: { middlewareMode: true, hmr: { server } } })
  app.use(vite.middlewares)
} else {
  app.use(express.static('dist/client'))
}

server.listen(port, host, () => {
  console.log(`Portfolio listening on http://${host}:${port}`)
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => {
    server.close(async () => {
      await store?.close()
      process.exit(0)
    })
  })
}
