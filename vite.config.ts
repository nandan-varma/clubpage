import { defineConfig } from "vite";
import vinext from "vinext";
import { createHash } from "node:crypto";
import { patchCssModules } from "vite-css-modules";
import path from "node:path";

// Pages-only static export (next.config.js sets output: "export").
// disableAppRouter lets vinext build without @cloudflare/vite-plugin even though
// cloudflare.config.ts exists for `cf deploy dist/client`.
export default defineConfig({
  plugins: [
    patchCssModules({ exportMode: "default" }),
    vinext({ disableAppRouter: true }),
  ],
  css: {
    modules: {
      generateScopedName(name: string, filename: string) {
        const relativePath = path.relative(import.meta.dirname, filename.replace(/\?.*$/, "")).replaceAll("\\", "/");
        return `_${name}_${createHash("sha256").update(relativePath).digest("hex").slice(0, 7)}`;
      },
    },
  },
});
