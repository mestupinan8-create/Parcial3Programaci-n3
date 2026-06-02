import { normalizeEmail, readDatabase, updateDatabase } from './dataRepository.js'

export async function findUserByEmail(email) {
  const database = await readDatabase()
  const normalizedEmail = normalizeEmail(email)
  return database.users.find((user) => user.email === normalizedEmail) ?? null
}

export async function findUserByToken(token) {
  const database = await readDatabase()
  return database.users.find((user) => user.token === token) ?? null
}

export async function getAdmin() {
  const database = await readDatabase()
  return database.admin
}

export async function setAdminToken(token) {
  return updateDatabase((database) => {
    database.admin.token = token
  })
}

export async function saveUser(user) {
  return updateDatabase((database) => {
    database.users.push(user)
    database.meta.nextUserId += 1
  })
}

export async function updateUser(userId, updater) {
  return updateDatabase((database) => {
    const user = database.users.find((item) => item.id === userId)

    if (user) {
      updater(user)
    }
  })
}