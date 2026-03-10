import { defineConfig } from "vite";
import handlebars from "vite-plugin-handlebars";
import { resolve } from "path";
import getData from "./data/index.js";

const repoName = "mi-portafolio";

export default defineConfig({
  base: `/${repoName}/`,
  plugins: [
    handlebars({
      partialDirectory: resolve(__dirname, "components"),
      context(pagePath) {
        return getData(pagePath);
      }
    })
  ],
  build: {
    minify: true,
    cssMinify: true
  }
});