import axios from "axios";

const http = axios.create({
  baseURL: "http://localhost:4000/api/",
  withCredentials: true, // cookie gönderilsin
});

export default http;
