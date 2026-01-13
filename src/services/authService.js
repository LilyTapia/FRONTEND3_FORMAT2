const API_KEY =
  'x-api-key: pub_a9366f93746b5b0cd24165f05ff8ed322d70c388dd0f8893046d3829cbc984df'
const PROJECT_ID = '1582'
const REQRES_ENV = 'prod'
const BASE_URL = 'https://reqres.in/api'

const normalizeApiKey = (value) => value.replace(/^x-api-key:\s*/i, '').trim()

const handleResponse = async (response) => {
  const data = await response.json()

  if (!response.ok) {
    const error = new Error(data?.error || data?.message || 'Solicitud fállida.')
    error.status = response.status
    throw error
  }

  return data
}

export const loginStep1 = async (email) => {
  const response = await fetch(`${BASE_URL}/app-users/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': normalizeApiKey(API_KEY),
      'x-reqres-env': REQRES_ENV,
    },
    body: JSON.stringify({ email, project_id: PROJECT_ID }),
  })

  return handleResponse(response)
}

export const verifyToken = async (token) => {
  const response = await fetch(`${BASE_URL}/app-users/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-reqres-env': REQRES_ENV,
    },
    body: JSON.stringify({ token }),
  })

  return handleResponse(response)
}
