import axios, { type AxiosInstance } from 'axios'

class ApiService {
  apiClient: AxiosInstance
  constructor() {
    this.apiClient = axios.create({
      baseURL: import.meta.env.VITE_BASE_API,
      responseType: 'json',
    })
  }
}

export default ApiService
