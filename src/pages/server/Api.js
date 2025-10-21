import axios from "axios";

const API_URL = "https://inventoryserver-1rzu.onrender.com/products";

export const getProducts = async() => await axios.get(API_URL);
export const getProductById = async(id) => await axios.get(`${API_URL}/${id}`);
export const addProduct = async(data) => await axios.post(API_URL, data);
export const updateProduct = async(id, data) => await axios.put(`${API_URL}/${id}`, data);
export const deleteProduct = async(id) => await axios.delete(`${API_URL}/${id}`);