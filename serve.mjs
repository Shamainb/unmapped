// Node server for Render: serves built client assets and hands everything else to TanStack Start.
import { serve } from "srvx";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import handler from "./dist/server/server.js";

const clientDir = new URL("./dist/client/", import.meta.url).pathname;
const types = { ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".woff2": "font/woff2", ".json": "application/json", ".webp": "image/webp", ".txt": "text/plain" };

serve({
  port: Number(process.env.PORT) || 3000,
  hostname: "0.0.0.0",
  async fetch(req) {
    const url = new URL(req.url);
    const path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
    if (path !== "/" && extname(path)) {
      const file = join(clientDir, path);
      if (file.startsWith(clientDir)) {
        try {
          if ((await stat(file)).isFile()) {
            const headers = { "content-type": types[extname(file)] || "application/octet-stream" };
            if (path.startsWith("/assets/")) headers["cache-control"] = "public, max-age=31536000, immutable";
            return new Response(await readFile(file), { headers });
          }
        } catch {}
      }
    }
    return handler.fetch(req);
  },
});
