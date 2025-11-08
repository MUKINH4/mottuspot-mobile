import axios from "axios";

// const BASE_URL = process.env.EXPO_PUBLIC_URL;
const BASE_URL = "localhost"

export const api = axios.create({
  baseURL: `http://${BASE_URL}:8080`,
});