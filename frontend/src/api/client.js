const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

function getHeaders(token, hasBody = false) {
  const headers = {
    Accept: 'application/json',
  }

  if (hasBody) {
    headers['Content-Type'] = 'application/json'
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  return headers
}

export async function apiRequest(path, { method = 'GET', token, body } = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: getHeaders(token, Boolean(body)),
    body: body ? JSON.stringify(body) : undefined,
  })

  const payload = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(payload.message || 'No se pudo completar la peticion')
  }

  return payload.data
}