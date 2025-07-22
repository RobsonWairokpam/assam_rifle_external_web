import axios from "axios";
import { base_url } from "./constant";

const api = axios.create({
  baseURL: base_url,
  timeout: 300000, // 5 minutes
});
export default api;
