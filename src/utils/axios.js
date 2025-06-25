import axios from "axios";
import { base_url } from "./constant";

const api = axios.create({
  baseURL: base_url,
});
export default api;
