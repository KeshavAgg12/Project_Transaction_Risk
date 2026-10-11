import { apiGet } from './apiClient.js'

export const getPipelineStatus = () => apiGet('/pipeline')
