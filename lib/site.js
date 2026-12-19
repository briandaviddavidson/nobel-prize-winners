// Where the site is deployed; next.config.mjs and client-side fetches share it.
// The site build sets NEXT_PUBLIC_BASE_PATH (e.g. /stories/nobel); the default keeps older builds working.
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || '/nobel').replace(/\/$/, '');
export const DETAILS_FILE = 'data/laureate-details.json';
