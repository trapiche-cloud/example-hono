const { Hono } = require('hono')
const { serve } = require('@hono/node-server')

const app = new Hono()
const PORT = Number(process.env.PORT) || 3000

let counter = 0

app.get('/', (c) => c.json({ app: 'example-hono', framework: 'hono' }))

app.get('/counter', (c) => c.json({ count: counter }))

app.post('/counter/increment', (c) => {
  counter++
  return c.json({ count: counter })
})

app.post('/counter/decrement', (c) => {
  counter--
  return c.json({ count: counter })
})

serve({ fetch: app.fetch, port: PORT, hostname: '0.0.0.0' }, () => {
  console.log(`Server running on port ${PORT}`)
})
