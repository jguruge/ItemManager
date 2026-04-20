import axios from 'axios';

// Create Axios instance
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

// GET all items
export const getItems = () => API.get('/items');

// CREATE item
export const createItem = (data) => API.post('/items', data);

// DELETE item
export const deleteItem = (id) => API.delete(`/items/${id}`);

// UPDATE item
export const updateItem = (id, data) => 
  API.put(`/items/${id}`, data);

export default API;