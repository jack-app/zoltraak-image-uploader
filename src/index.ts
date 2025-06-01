import { Hono } from 'hono'
import { html } from 'hono/html'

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
app.get('/mtiYAALpV9CNVew', async (c) => {
  const bucket = await c.env.R2_BUCKET
  console.log('Listing objects in R2 bucket:', bucket)
  const list = await bucket.list({ limit: 1000 }) // 最大1000件取得
  return c.html(html`
    <html>
      <body>
        <h1>画像のリスト</h1>
        <p>画像の件数: ${list.objects.length}</p>
        <ul>
          ${list.objects.map(obj => html`
            <li>
              <a href="/images/${obj.key}/show">${obj.key}</a>
            </li>
          `)}
        </ul>
      </body>
    </html>
  `)
})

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


// GET /images/:id/qr - QRコードを生成して表示するHTML
app.get('/images/:id/show', async (c) => {
  const id = c.req.param('id')
  const origin = c.req.url.split('/images/')[0]
  const imageUrl = `${origin}/images/${id}`
  const thisUrl = `${origin}/images/${id}/show`

  return c.html(html`
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js" integrity="sha512-CNgIRecGo7nphbeZ04Sc13ka07paqdeTu0WR1IM4kNcpmBAUSHSQX0FslNhTDadL4O5SAGapGt4FodqL8My0mA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>  
  <body>
    <h1>千年生きたAR魔法使い 記念写真コーナー</h1>
        <img src="${imageUrl}" alt="Uploaded Image" style="max-width: 90%; height: auto;" />
        <br/>
        <a href="${imageUrl}" download>ダウンロードする</a>
    <p>↓お手元のスマホで読み込んでネ！↓</p>
    <div id="qrcode"></div>
    <script>
      new QRCode(document.getElementById("qrcode"), {
        text: "${thisUrl}",
        width: 256,
        height: 256,
      });
    </script>
  </body>

  `)
})


// GET /users/:userId/images - ユーザーの画像一覧
app.get('/users/:userId/images', async (c) => {
  const userId = c.req.param('userId')
  const { results } = await c.env.DB.prepare(
    'SELECT file_id FROM user_images WHERE user_id = ?'
  ).bind(userId).all()

  return c.html(html`
    <html>
      <body>
        <h1>${userId} さんの画像一覧</h1>
        <ul>
          ${results.map((row: any) => html`
            <li><a href="/images/${row.file_id}/show">${row.file_id}</a></li>
          `)}
        </ul>
      </body>
    </html>
`)
})

// GET /users - ユーザー一覧
app.get('/users', async (c) => {
  const { results } = await c.env.DB.prepare(
    'SELECT DISTINCT user_id FROM user_images'
  ).all()

  return c.html(html`
    <html>
      <body>
        <h1>ユーザー一覧</h1>
        <ul>
          ${results.map((row: any) => html`
            <li><a href="/users/${row.user_id}/images">${row.user_id}</a></li>
          `)}
        </ul>
      </body>
    </html>
  `)
})
export default app
