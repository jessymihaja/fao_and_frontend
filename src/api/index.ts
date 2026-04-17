import api from './client'

export const authApi = {
  login:      (data: unknown) => api.post('/login', data),
  logout:     () => api.post('/logout'),
  me:         () => api.get('/me'),
  setup2FA:   () => api.post('/auth/2fa/setup'),
  confirm2FA: (code: string) => api.post('/auth/2fa/confirm', { code }),
}
export const projectsApi = {
  list:        (params?: unknown) => api.get('/projects', { params }),
  show:        (id: number) => api.get(`/projects/${id}`),
  create:      (data: unknown) => api.post('/projects', data),
  update:      (id: number, data: unknown) => api.put(`/projects/${id}`, data),
  delete:      (id: number) => api.delete(`/projects/${id}`),
  updatePhase: (id: number, phase: string) => api.patch(`/projects/${id}/phase`, { phase }),
  dashboard:   () => api.get('/dashboard'),
}
export const financingApi = {
  getByProject:   (pid: number) => api.get(`/projects/${pid}/financing`),
  create:         (pid: number, data: unknown) => api.post(`/projects/${pid}/financing`, data),
  addTransaction: (fid: number, data: unknown) => api.post(`/financings/${fid}/transactions`, data),
  summary:        () => api.get('/financings/summary'),
}
export const indicatorsApi = {
  list:   (params?: unknown) => api.get('/indicators', { params }),
  create: (data: unknown) => api.post('/indicators', data),
  update: (id: number, data: unknown) => api.patch(`/indicators/${id}`, data),
  delete: (id: number) => api.delete(`/indicators/${id}`),
}
export const documentsApi = {
  list:   (params?: unknown) => api.get('/documents', { params }),
  upload: (data: FormData) => api.post('/documents', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete: (id: number) => api.delete(`/documents/${id}`),
}
export const usersApi = {
  list:        () => api.get('/users'),
  create:      (data: unknown) => api.post('/users', data),
  update:      (id: number, data: unknown) => api.put(`/users/${id}`, data),
  delete:      (id: number) => api.delete(`/users/${id}`),
  activityLog: (params?: unknown) => api.get('/activity-log', { params }),
}
export const reportsApi = {
  progress:   (params?: unknown) => api.get('/reports/progress', { params }),
  financial:  (params?: unknown) => api.get('/reports/financial', { params }),
  indicators: (params?: unknown) => api.get('/reports/indicators', { params }),
}
export const publicApi = {
  faqs:        (params?: unknown) => api.get('/faqs', { params }),
  sendContact: (data: unknown) => api.post('/contact', data),
}