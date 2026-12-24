const APP_NAME = "Learn from zero";
const LANDING_URL = import.meta.env.VITE_LANDING_URL;
const APP_URL = import.meta.env.VITE_APP_URL;
const API_URL = `${import.meta.env.VITE_API_URL}/`;
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
/** Where the lesson recordings are served from. Defaults to this site's own public/ folder. */
const VOICE_BASE_URL = import.meta.env.VITE_VOICE_BASE_URL || "/";

export const environments = {
  APP_NAME,
  LANDING_URL,
  APP_URL,
  API_URL,
  GOOGLE_MAPS_API_KEY,
  VOICE_BASE_URL,
};
