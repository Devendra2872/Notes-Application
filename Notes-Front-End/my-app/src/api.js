import axios from 'axios'
export const api = axios.create({ baseURL: 'http://localhost:8080' })
api.interceptors.request.use((config) => {
const token = localStorage.getItem('token')
if (token) config.headers.Authorization = `Bearer ${token}`
return config
})
export const login = (username, password) => api.post('/api/auth/login', {
username, password })
export const registerUser = (username, password) => api.post('/api/auth/register', { username, password })
export const listNotes = () => api.get('/api/notes')
export const createNote = (title, content) => api.post('/api/notes', {
title, content })
export const updateNote = (id, title, content, version) => api.put(`/api/
notes/${id}`, { title, content, version })
export const deleteNote = (id) => api.delete(`/api/notes/${id}`)