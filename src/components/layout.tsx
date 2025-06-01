import { html } from "hono/html";

export const Layout = (props: { children?: any }) => html`<!DOCTYPE html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>千年生きたAR魔法使い 記念写真コーナー</title>
  </head>
  <html>
    <body>
      ${props.children}
    </body>
  </html>`;
