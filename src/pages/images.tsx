import { html } from "hono/html";
import { css, keyframes } from "hono/css";
import { Layout } from "../components/layout";

type ImageListProps = {
  origin: string;
  userId: string;
  results: { file_id: string }[];
};

const colors = {
  hair: "#e8edf3", // Mist Silver
  robe: "#d8e6dd", // Light Sage
  trim: "#c2a85d", // Antique Gold
  grass: "#98c28e", // Meadow Green
  sky: "#8fc1e3", // Sky Blue
  highlight: "#f3ab7a", // Warm Peach
  emotion: "#d16262", // Plum Pink
  primary: "#5ECADB",
  text: "#2c2c2c", // Base text
  background: "#e8edf3", // Set to hair color as background
  border: "#c2a85d", // Match trim for consistency
};

const magicHeadingClass = css`
  font-family: "Cinzel", "Zen Old Mincho", serif;
  font-size: 3rem;
  color: ${colors.background};
  font-weight: 900;
  text-shadow: 1px 1px 5px ${colors.primary};

  /* -webkit-text-stroke: 0.01px ${colors.primary}; */
`;
const magicCircleAnimation = keyframes`
    from {
      transform: translateX(-50%) rotate(0deg);
    }
    to {
      transform: translateX(-50%) rotate(360deg);
    }
`;
const magicCircleClass = css`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 50vw;
  height: 50vw;
  z-index: -1;
  animation: ${magicCircleAnimation} 20s linear infinite;
  opacity: 0.3;
`;

const magicLinkClass = css`
  color: ${colors.highlight};
  font-weight: bold;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
    color: ${colors.emotion};
  }
`;
const qrLinkClass = css`
  color: ${colors.border};
  text-decoration: none;
  font-size: 0.5rem;
  font-family: monospace;
`;

const qrcodeStyle = css`
  margin: 1rem auto;
  width: fit-content;
  padding: 1rem;
  background: ${colors.background};
  border: 2px solid ${colors.border};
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
  background: ${colors.background};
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

const ImagesPage = ({ origin, userId, results }: ImageListProps) => {
  const thisUrl = origin + `/users/${userId}/images`;
  return (
    <Layout>
      <div style={{ position: "relative" }}>
        <img src="/magic_circle.png" class={magicCircleClass} alt="Magic Circle" />
        <h1 class={magicHeadingClass}>千年生きたAR魔法使い</h1>
        <p>本日はご来場いただきありがとうございました！記念写真は以下の二次元コードからダウンロードしてください！</p>
        <div>
          <p>スマホからはこちらにアクセスしてね！</p>
          <div id="qrcode" class={qrcodeStyle}></div>
          <p>
            <a class={qrLinkClass} href={thisUrl}>
              https://zoltraak-img.nac-39.com/users/koreha-dummy-dayo/images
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
              colorDark: "${colors.trim}",
              colorLight: "${colors.hair}",
              text: "https://zoltraak-img.nac-39.com/users/koreha-dummy-dayo/images",
              width: 256,
              height: 256,
            });
          </script>
        `}
      </div>
    </Layout>
  );
};

export default ImagesPage;
