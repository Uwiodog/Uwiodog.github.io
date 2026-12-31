module.exports = function (eleventyConfig) {
  // Files copied straight to docs/ untouched
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/images");
  // The Times Keep Changing podcast site: a finished static site, copied as is
  eleventyConfig.addPassthroughCopy("src/times-keep-changing");
  eleventyConfig.ignores.add("src/times-keep-changing/**");
  // Case study pages: finished static pages, copied as is
  eleventyConfig.addPassthroughCopy("src/case-study");
  eleventyConfig.ignores.add("src/case-study/**");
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

  // All project pages: newest `year` first, then by `order`
  const byOrder = (a, b) => (a.data.order ?? 99) - (b.data.order ?? 99);
  const allProjects = (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/projects/*.md")
      .sort((a, b) => (b.data.year ?? 0) - (a.data.year ?? 0) || byOrder(a, b));

  eleventyConfig.addCollection("projects", allProjects);

  // Every tag used by a project, with how many projects use it (most used first).
  // Powers the tag buttons on /work/.
  eleventyConfig.addCollection("projectTags", (collectionApi) => {
    const counts = new Map();
    for (const project of allProjects(collectionApi)) {
      for (const tag of project.data.tags || []) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    return [...counts]
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
  });

  // collections.projects | featured -> only `featured: true`, sorted by `order`
  eleventyConfig.addFilter("featured", (projects) =>
    projects.filter((p) => p.data.featured).sort(byOrder)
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
