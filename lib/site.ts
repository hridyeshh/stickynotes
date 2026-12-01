// The site's public origin, for absolute URLs in metadata, the sitemap and robots.txt. The apex (stickynotes.in)
// redirects here, and the extension's WEB_ORIGIN is this same origin (scripts/pack-extension.sh).
export const SITE_URL = "https://www.stickynotes.in";

/** What stickynotes is, in one line: the pages' meta description and the landing's structured data. */
export const DESCRIPTION =
  "A free browser extension for Chrome, Edge and Brave: select a passage on any page and keep it as a note, filed under its topic with every source listed.";

/** puzzlecafe's site (the consent page's Cancel). The API's own PUZZLECAFE_SITE_URL decides where Allow goes. */
export const PUZZLECAFE_URL = process.env.PUZZLECAFE_SITE_URL || "https://www.puzzlecafe.in";
