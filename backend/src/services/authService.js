import { createToken, hashPassword } from './cryptoService.js'
import {
  findUserByEmail,
  findUserByToken,
  getAdmin,
  saveUser,
  setAdminToken,
  updateUser,
} from '../repositories/authRepository.js'
import { normalizeEmail } from '../repositories/dataRepository.js'

function stripSecrets(account) {
  if (!account) {
    return null
  }

  const { passwordHash, token, ...publicAccount } = account
  return publicAccount
}

function passwordMatches(storedPassword, incomingPassword) {
  return storedPassword === incomingPassword || storedPassword === hashPassword(incomingPassword)
}

export async function registerParticipant(payload) {
  const { name, email, password, role } = payload
  const normalizedEmail = normalizeEmail(email)

  if (!['student', 'teacher'].includes(role)) {
    throw new Error('El rol debe ser student o teacher')
  }

  if (!name?.trim() || !normalizedEmail || !password?.trim()) {
    throw new Error('Nombre, correo y contraseña son obligatorios')
  }

  const existingUser = await findUserByEmail(normalizedEmail)
  if (existingUser) {
    throw new Error('Ya existe un usuario con ese correo')
  }

  const token = createToken(role)
  const user = {
    id: `user-${Date.now()}`,
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: hashPassword(password),
    role,
    token,
    createdAt: new Date().toISOString(),
  }

  await saveUser(user)
  return {
    token,
    user: stripSecrets(user),
  }
}

export async function loginParticipant(payload) {
  const { email, password } = payload
  const user = await findUserByEmail(email)

  if (!user || !['student', 'teacher'].includes(user.role) || !passwordMatches(user.passwordHash, password)) {
    throw new Error('Credenciales invalidas')
  }

  const token = createToken(user.role)
  await updateUser(user.id, (currentUser) => {
    currentUser.token = token
  })

  return {
    token,
    user: stripSecrets({ ...user, token }),
  }
}

export async function loginAdmin(payload) {
  const { username, password } = payload
  const admin = await getAdmin()

  if (!admin || admin.username !== username || !passwordMatches(admin.passwordHash, password)) {
    throw new Error('Credenciales de administrador invalidas')
  }

  const token = createToken('admin')
  await setAdminToken(token)

  return {
    token,
    user: stripSecrets({ ...admin, token }),
  }
}

export async function getCurrentAccount(token) {
  if (!token) {
    return null
  }

  const admin = await getAdmin()
  if (admin?.token === token) {
    return stripSecrets(admin)
  }

  const user = await findUserByToken(token)
  return stripSecrets(user)
}