import purgecss from "@fullhuman/postcss-purgecss";

export default {
  plugins: [
    purgecss({
      content: [
        "./index.html",
        "./components/**/*.hbs",
        "./data/**/*.js",
        "./index.js"
      ],
      defaultExtractor: (content) =>
        content.match(/[\w-/:]+(?<!:)/g) || []
    })
  ]
};