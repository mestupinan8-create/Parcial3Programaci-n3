import { readFile, writeFile } from 'node:fs/promises'
import { dataFilePath } from '../config/dataFile.js'

export async function readDatabase() {
  const raw = await readFile(dataFilePath, 'utf8')
  return JSON.parse(raw)
}

export async function writeDatabase(database) {
  await writeFile(dataFilePath, `${JSON.stringify(database, null, 2)}\n`, 'utf8')
}

export async function updateDatabase(mutator) {
  const database = await readDatabase()
  const result = await mutator(database)
  await writeDatabase(database)
  return result
}

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase()
}