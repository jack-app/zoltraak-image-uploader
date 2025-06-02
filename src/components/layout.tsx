import { html } from "hono/html";
import { css, Style } from "hono/css";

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
  text: "#2c2c2c", // Base text
  background: "#e8edf3", // Set to hair color as background
  border: "#c2a85d", // Match trim for consistency
};

const bodyClass = css`
  background: #c1ccd9; //${colors.background};
  font-family: "Cinzel", "Zen Old Mincho", serif;
  color: ${colors.text};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-weight: 400;
  font-style: normal;
`;

const childrenStyle = css`
  padding: 0 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const frameStyle = css`
  .wrapper {
    width: 100vw;
    display: flex;
    justify-content: space-between;
    pointer-events: none;
    z-index: 9999;
    height: 30vw;
  }

  .top-left {
    width: 30vw;
    transform: scaleY(-1);
  }

  .top-right {
    width: 30vw;
    transform: scale(-1, -1);
  }

  .bottom-right {
    width: 30vw;
    transform: scaleX(-1);
  }
`;
export const Layout = (props: { children?: any }) =>
  html`<!DOCTYPE html>
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
      <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400..900&family=Zen+Old+Mincho&display=swap" rel="stylesheet" />
      <title>千年生きたAR魔法使い 記念写真コーナー</title>
    </head>
    <html>
      <body class="${bodyClass} ${frameStyle}">
        <style id="hono-css"></style>
        <div class="wrapper">
          <img src="/frame2.svg" class="top-left" />
          <img src="/frame2.svg" class="top-right" />
        </div>

        <div class="${childrenStyle}">${props.children}</div>
        <div class="wrapper">
          <img src="/frame2.svg" class="bottom-left" />
          <img src="/frame2.svg" class="bottom-right" />
        </div>
      </body>
    </html>`;
