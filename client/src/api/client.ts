import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
})

// Interceptor para manejo de errores
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

export const contactAPI = {
  send: async (data: { name: string; email: string; message: string }) => {
    const response = await apiClient.post('/contact', data)
    return response.data
  },
}
