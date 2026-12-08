module.exports = function (eleventyConfig) {
  // Files copied straight to docs/ untouched
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");
  // Stops GitHub Pages running Jekyll over the built site
  eleventyConfig.addPassthroughCopy({ "src/.nojekyll": ".nojekyll" });
  // Tells GitHub Pages to serve this site at andrewnathanael.com
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });

  // Pages with `draft: true` show up with `npm start` but are left out of `npm run build`
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") {
      return false;
    }
  });

  // All project pages, sorted by the `order` value in their front matter
  eleventyConfig.addCollection("projects", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/projects/*.md")
      .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99))
  );

  // {% figure "/images/off-axis/sketch.jpg", "Alt text", "Optional caption" %}
  const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  eleventyConfig.addShortcode("figure", (src, alt, caption = "") => {
    const cap = caption ? `<figcaption>${caption}</figcaption>` : "";
    return `<figure><img src="${attr(src)}" alt="${attr(alt)}" loading="lazy">${cap}</figure>`;
  });

  eleventyConfig.addShortcode("year", () => String(new Date().getFullYear()));

  return {
    dir: {
      input: "src",
      output: "docs",
      includes: "_includes",
      data: "_data",
    },
    // Lets Markdown pages use Nunjucks: {% figure %}, {# comments #}, loops
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
