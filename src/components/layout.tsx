import { html } from "hono/html";
import { css } from "hono/css";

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

const bodyClass = css`
  background: ${colors.background};
  font-family: "Cinzel", "Zen Old Mincho", serif;
  color: ${colors.text};
  text-shadow: 1px 1px 2px ${colors.border};
  display: flex;
  flex-direction: column;
  align-items: center;
  font-weight: 400;
  font-style: normal;
  background-image: url("/book.png");
  background-size: 100%;
  padding-top: 27.5vh;
  padding-bottom: 27.5vh;
  box-sizing: border-box;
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
      <body class="${bodyClass}">
        <style id="hono-css"></style>
        ${props.children}
      </body>
    </html>`;
