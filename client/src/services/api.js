import axios from "axios";

const api = axios.create({
  baseURL: "https://job-application-tracker-tz8v.onrender.com/api",
});

export default api;