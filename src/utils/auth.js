const TOKEN_KEY = 'authToken'
const PENDING_EMAIL_KEY = 'pendingEmail'
const USER_EMAIL_KEY = 'userEmail'

export const getToken = () => localStorage.getItem(TOKEN_KEY)

export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token)
}

export const clearToken = () => {
  localStorage.removeItem(TOKEN_KEY)
}

export const getPendingEmail = () =>
  sessionStorage.getItem(PENDING_EMAIL_KEY)

export const setPendingEmail = (email) => {
  sessionStorage.setItem(PENDING_EMAIL_KEY, email)
}

export const clearPendingEmail = () => {
  sessionStorage.removeItem(PENDING_EMAIL_KEY)
}

export const getUserEmail = () => localStorage.getItem(USER_EMAIL_KEY)

export const setUserEmail = (email) => {
  localStorage.setItem(USER_EMAIL_KEY, email)
}

export const clearUserEmail = () => {
  localStorage.removeItem(USER_EMAIL_KEY)
}
