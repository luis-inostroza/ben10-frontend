import * as axios from "axios";

const API_ENDPOINT = import.meta.env.VITE_API_ENDPOINT;

export const ben10ApiRest = axios.create({
  baseURL: API_ENDPOINT,
});
