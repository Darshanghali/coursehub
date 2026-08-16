import axios from "axios";

const apiUrl = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/$/, "");

axios.interceptors.request.use((config) => {
  if (config.url?.startsWith("http://localhost:3000")) {
    config.url = config.url.replace("http://localhost:3000", apiUrl);
  }
  return config;
});

export default apiUrl;
