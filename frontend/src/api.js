import axios from "axios";
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:10000"
});
export const endpoints = {
  electronics: {
    list: "/electronic/getAll",
    create: "/electronic/saveEle",
    one: id => `/electronic/get/id/${id}`,
    update: id => `/electronic/update/id/${id}`,
    remove: id => `/electronic/delete/id/${id}`
  },
  brands: {
    list: "/elecBrands/getAll",
    create: "/elecBrands/saveEB",
    one: id => `/elecBrands/getEB/id/${id}`,
    update: id => `/elecBrands/updateEB/id/${id}`,
    remove: id => `/elecBrands/delete/id/${id}`
  },
  categories: {
    list: "/categories/getAll",
    create: "/categories/saveCate",
    one: id => `/categories/get/id/${id}`,
    update: id => `/categories/update/id/${id}`,
    remove: id => `/categories/delete/id/${id}`
  }
};
export default api;
