// Where the live OFF AXIS app is.
// `npm start` / `npm run dev` (Eleventy serve) -> your local Node server.
// `npm run build` (what gets deployed)          -> the public server.
// Override either with OFF_AXIS_URL=... if needed.
const isServe = process.env.ELEVENTY_RUN_MODE === "serve" || process.env.ELEVENTY_RUN_MODE === "watch";

module.exports = {
  offAxis:
    process.env.OFF_AXIS_URL ||
    (isServe ? "http://localhost:3000" : "https://offaxis.andrewnathanael.com")
};
