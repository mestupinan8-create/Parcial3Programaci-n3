import crypto from 'node:crypto'

const SALT = 'reservas-salones-demo'

export function hashPassword(password) {
  return crypto.createHash('sha256').update(`${SALT}:${password}`).digest('hex')
}

export function createToken(prefix) {
  return `${prefix}-${crypto.randomUUID()}`
}