import { publicSite } from "./app/public-site.mjs";
import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
const options = {
  bundle: true,
  minify: true,
  write: false,
  loader: { ".woff2": "dataurl", ".woff": "dataurl" },
  jsx: "automatic",
  define: {
    "process.env.NEXT_PUBLIC_OFFLINE_SITE": JSON.stringify(
      publicSite(process.env.SITE_URL),
    ),
    "process.env.NODE_ENV": '"production"',
  },
};
const { outputFiles } = await build({
  ...options,
  outdir: "external",
  stdin: {
    contents: `
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/space-grotesk'
import '@fontsource/caveat/700.css'
import './app/style.css'
import App from './app/page.jsx'
import {createRoot} from 'react-dom/client'
createRoot(document.querySelector('#app')).render(<App/>)`,
    resolveDir: process.cwd(),
    loader: "jsx",
  },
});
const get = (ext) => outputFiles.find((x) => x.path.endsWith(ext)).text;
const favicon = readFileSync(
  new URL("./app/favicon.ico", import.meta.url),
  "base64",
);
writeFileSync(
  "Merge Conflict.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Merge Conflict</title><link rel="icon" href="data:image/x-icon;base64,${favicon}"><style>${get(".css")}</style><div id="app"></div><script>${get(".js").replaceAll("</script", "<\\/script")}</script></html>`,
);
