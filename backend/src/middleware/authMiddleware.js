import { getCurrentAccount } from '../services/authService.js'

function extractToken(request) {
  const header = request.headers.authorization || ''
  const [scheme, token] = header.split(' ')

  if (scheme !== 'Bearer' || !token) {
    return null
  }

  return token
}

export async function requireAuth(request, response, next) {
  try {
    const token = extractToken(request)
    const account = await getCurrentAccount(token)

    if (!account) {
      return response.status(401).json({ success: false, message: 'No autorizado' })
    }

    request.account = account
    next()
  } catch (error) {
    next(error)
  }
}

export function requireRole(roles) {
  return (request, response, next) => {
    if (!request.account || !roles.includes(request.account.role)) {
      return response.status(403).json({ success: false, message: 'No tienes permisos para esta accion' })
    }

    next()
  }
}