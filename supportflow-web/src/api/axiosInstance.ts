import axios from 'axios'
import { message } from 'antd'

function createClient(baseURL: string) {
  const client = axios.create({ baseURL, headers: { 'Content-Type': 'application/json' } })
  client.interceptors.request.use((config) => {
    const raw = localStorage.getItem('supportflow-session')
    if (raw) config.headers.Authorization = `Bearer ${JSON.parse(raw).token}`
    return config
  })
  client.interceptors.response.use((response) => response, (error) => {
    if (error.response?.status !== 401) message.error(error.response?.data?.message ?? 'Something went wrong. Please try again.')
    return Promise.reject(error)
  })
  return client
}

const gatewayBaseURL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080'

export const authClient = createClient(gatewayBaseURL)
export const ticketClient = createClient(gatewayBaseURL)
