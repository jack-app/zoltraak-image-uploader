import { Hono } from 'hono'
import { html } from 'hono/html'
import UsersPage from './pages/users'
import ImagesPage from './pages/images'


type Bindings = {
  R2_BUCKET: R2Bucket
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

// POST /images - 画像アップロード
app.post('/images', async (c) => {
  const formData = await c.req.formData()
  const file = formData.get('file') as File | null
  const userId = formData.get('userid') as string | null
  if (userId && typeof userId !== 'string') {
    return c.text('Invalid userId', 400)
  }
  if (!file) return c.text('No file provided', 400)

  const id = crypto.randomUUID()
  await c.env.R2_BUCKET.put(id, await file.arrayBuffer(), {
    httpMetadata: {
      contentType: file.type
    }
  })

  if (userId) {
    console.log(`Associating file ${id} with user ${userId}`)
    await c.env.DB.prepare(
      'INSERT INTO user_images (user_id, file_id) VALUES (?, ?)'
    ).bind(userId, id).run()
  }

  return c.json({ id, userId }, 201)
})

// GET /images - ファイル名一覧
// app.get('/mtiYAALpV9CNVew', async (c) => {
//   const bucket = await c.env.R2_BUCKET
//   console.log('Listing objects in R2 bucket:', bucket)
//   const list = await bucket.list({ limit: 1000 }) // 最大1000件取得
//   return c.html(html`
//     <html>
//       <body>
//         <h1>画像のリスト</h1>
//         <p>画像の件数: ${list.objects.length}</p>
//         <ul>
//           ${list.objects.map(obj => html`
//             <li>
//               <a href="/images/${obj.key}/show">${obj.key}</a>
//             </li>
//           `)}
//         </ul>
//       </body>
//     </html>
//   `)
// })

// GET /images/:id - R2にある画像をそのまま返す
app.get('/images/:id', async (c) => {
  const id = c.req.param('id')
  const object = await c.env.R2_BUCKET.get(id)
  if (!object) return c.text('Not Found', 404)

  return new Response(object.body, {
    headers: {
      'Content-Type': object.httpMetadata?.contentType || 'application/octet-stream',
    },
  })
})



// GET /users/:userId/images - ユーザーの画像一覧
app.get('/users/:userId/images', async (c) => {
  const userId = c.req.param('userId')
  const origin = c.req.url.split('/users/')[0]

  const userExists = await c.env.DB.prepare(
    'SELECT COUNT(*) as count FROM user_images WHERE user_id = ?'
  ).bind(userId).first()
  if (!userExists || userExists.count === 0) {
    return c.text('User not found', 404)
  }
  const { results } = await c.env.DB.prepare(
    'SELECT file_id FROM user_images WHERE user_id = ?'
  ).bind(userId).all()

  return c.render(ImagesPage({ origin, userId, results: results as { file_id: string }[] }))

})

// GET /user - ユーザー一覧
app.get('/xMcVJTJw73vQxf2', async (c) => {
  const { results } = await c.env.DB.prepare(
    'SELECT DISTINCT user_id FROM user_images ORDER BY user_id'
  ).all()

  return c.html(
    UsersPage({ results: results as { user_id: string }[] })
  )
})

export default app
