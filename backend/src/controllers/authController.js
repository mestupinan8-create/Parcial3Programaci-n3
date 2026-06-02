import { getCurrentAccount, loginAdmin, loginParticipant, registerParticipant } from '../services/authService.js'

export async function register(request, response, next) {
  try {
    const result = await registerParticipant(request.body)
    response.status(201).json({ success: true, data: result })
  } catch (error) {
    next(error)
  }
}

export async function login(request, response, next) {
  try {
    const { role } = request.body

    const result = role === 'admin'
      ? await loginAdmin(request.body)
      : await loginParticipant(request.body)

    response.json({ success: true, data: result })
  } catch (error) {
    next(error)
  }
}

export async function me(request, response, next) {
  try {
    const token = request.headers.authorization?.split(' ')[1]
    const account = await getCurrentAccount(token)

    if (!account) {
      return response.status(401).json({ success: false, message: 'No autorizado' })
    }

    response.json({ success: true, data: account })
  } catch (error) {
    next(error)
  }
}