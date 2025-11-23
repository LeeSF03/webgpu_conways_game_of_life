import { serve } from "bun";
import { join, extname } from "path";
import { readFile } from "fs/promises";

const BASE_DIR = join(import.meta.dir, "src");

const mimeTypes: Record<string, string> = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".ts": "application/javascript", // served as compiled JS
  ".css": "text/css",
  ".json": "application/json",
};

serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);
    let pathname = url.pathname;

    if (pathname === "/") pathname = "/index.html";

    const filePath = join(BASE_DIR, pathname);
    const ext = extname(filePath);

    try {
      if (pathname === "/index.js" || pathname === "/index.ts") {
        // Compile .ts to JS on the fly
        const result = await Bun.build({
          entrypoints: [filePath],
          target: "browser",
          format: "esm",
        });
        const js = await result.outputs[0]?.text();
        if (!js) {
          return new Response("Error compiling TypeScript", { status: 500 });
        }

        return new Response(js, {
          headers: { "Content-Type": "application/javascript" },
        });
      }

      const content = await readFile(filePath);
      const contentType = mimeTypes[ext] ?? "application/octet-stream";

      return new Response(content, {
        headers: { "Content-Type": contentType },
      });
    } catch (error) {
      console.error("Error serving file:", error);
      return new Response("404 Not Found", { status: 404 });
    }
  },
  development: true,
});

console.log("Server running at http://localhost:3000");
