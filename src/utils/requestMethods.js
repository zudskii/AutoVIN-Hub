import axios from "axios";
import { useSelector } from "react-redux";

const BASE_URL = process.env.REACT_APP_BASE_URL;
const user = JSON.parse(localStorage.getItem("persist:root"))?.user;
const currentUser = user && JSON.parse(user).currentUser;

const TOKEN = currentUser?.accessToken;


export const publicRequest = axios.create({
  baseURL: BASE_URL,
});
export const userRequest = axios.create({
  baseURL: BASE_URL,
  headers: { token: `Bearer ${TOKEN}` },
});
export const modelRequest = axios.create({
  baseURL: process.env.REACT_APP_MAKE_MODELS,
  headers: { token: `Bearer ${TOKEN}` },
});
export const scrapingRequest = axios.create({
  baseURL: process.env.REACT_APP_PAGE_SCRAPING,
  headers: { token: `Bearer ${TOKEN}` },
});
