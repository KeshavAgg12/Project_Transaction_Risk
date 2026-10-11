import { apiGet } from './apiClient.js'

export const getRiskAnalysis = () => apiGet('/risk-analysis')
