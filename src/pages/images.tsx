import { html } from "hono/html";
import { css } from "hono/css";
import { Layout } from "../components/layout";

type ImageListProps = {
  origin: string;
  userId: string;
  results: { file_id: string }[];
};

const colors = {
  background: "#f5e1b3", // Parchment Beige
  text: "#2c2c2c", // Charcoal
  heading: "#8a4f2c", // Burnt Umber
  accent: "#4b306a", // Royal Purple
  highlight: "#d4af37", // Antique Gold
  border: "#5b3924", // Deep Sepia
};

const magicHeadingClass = css`
  font-family: "Cinzel", "Zen Old Mincho", serif;
  color: ${colors.heading};
  text-shadow: 1px 1px 2px ${colors.border};
`;

const magicLinkClass = css`
  color: ${colors.accent};
  font-weight: bold;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
    color: ${colors.highlight};
  }
`;
const qrLinkClass = css`
  color: ${colors.highlight};
  text-decoration: none;
  font-size: 0.5rem;
  font-family: monospace;
`;

const textAlignCenter = css`
  text-align: center;
`;

const qrcodeStyle = css`
  margin: 1rem auto;
  width: fit-content;
  padding: 1rem;
  background: ${colors.background};
  border: 2px solid ${colors.highlight};
  box-shadow: 0 0 10px ${colors.border};
  border-radius: 10px;
`;

const ulClass = css`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 1rem;
  padding: 0;
  list-style: none;
  justify-content: center;
`;
const liClass = css`
  background: rgba(255, 255, 255, 0.1);
  padding: 0.5rem;
  border: 1px solid ${colors.border};
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 0 5px ${colors.border};
  transition: transform 0.2s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 10px ${colors.highlight};
  }
`;

const imgClass = css`
  border: 2px solid ${colors.border};
  border-radius: 4px;
  margin-bottom: 0.5rem;
`;

// const linkClass = css`
//   color: ${colors.primary};
//   text-decoration: none;
//   font-weight: bold;
//   &:hover {
//     text-decoration: underline;
//   }
// `;
const ImagesPage = ({ origin, userId, results }: ImageListProps) => {
  const thisUrl = origin + `/users/${userId}/images`;
  return (
    <Layout>
      <h1 class={magicHeadingClass}>千年生きたAR魔法使い</h1>
      <p>本日はお越しいただいてありがとうございました！記念写真は以下のQRコードからダウンロードしてください！</p>
      <div>
        <p>スマホからはこちらにアクセスしてね！</p>
        <div id="qrcode" class={qrcodeStyle}></div>
        <p>
          <a class={qrLinkClass} href={thisUrl}>
            {thisUrl}
          </a>
        </p>
      </div>
      <ul class={ulClass}>
        {results.map((row) => {
          return (
            <li key={row.file_id} class={liClass}>
              <img src={`${origin}/images/${row.file_id}`} alt={row.file_id} style={{ maxWidth: "100px", maxHeight: "100px" }} />
              <a class={magicLinkClass} href={`${origin}/images/${row.file_id}`} download>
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
            colorDark: "${colors.background}",
            colorLight: "${colors.text}",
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
