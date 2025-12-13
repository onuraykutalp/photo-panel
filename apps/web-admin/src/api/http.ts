import axios from "axios";
import { API_URL } from "../config/api";

// API base URL - http.ts için /api eklenmiş hali
const API_BASE_URL = `${API_URL}/api`;

const http = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // cookie gönderilsin
});

export default http;
