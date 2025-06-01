import { html } from "hono/html";
import { Layout } from "../components/layout";

type ImageListProps = {
  origin: string;
  userId: string;
  results: { file_id: string }[];
};

const ImagesPage = ({ origin, userId, results }: ImageListProps) => {
  const thisUrl = origin + `/users/${userId}/images`;
  return (
    <Layout>
      <h1>画像一覧</h1>
      <div>
        <p>スマホからはこちらにアクセスしてね！</p>
        <div id="qrcode"></div>
      </div>
      <ul>
        {results.map((row) => {
          return (
            <li key={row.file_id}>
              <img src={`${origin}/images/${row.file_id}`} alt={row.file_id} style={{ maxWidth: "100px", maxHeight: "100px" }} />
              <a href={`${origin}/images/${row.file_id}`} download>
                ダウンロードする
              </a>
            </li>
          );
        })}
      </ul>

      {html`
        <script
          src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"
          integrity="sha512-CNgIRecGo7nphbeZ04Sc13ka07paqdeTu0WR1IM4kNcpmBAUSHSQX0FslNhTDadL4O5SAGapGt4FodqL8My0mA=="
          crossorigin="anonymous"
          referrerpolicy="no-referrer"
        ></script>
        <script>
          new QRCode(document.getElementById("qrcode"), {
            text: "${thisUrl}",
            width: 256,
            height: 256,
          });
        </script>
      `}
    </Layout>
  );
};

export default ImagesPage;
