import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const currentDirname = dirname(fileURLToPath(import.meta.url))

export const dataFilePath = join(currentDirname, '..', 'data', 'data.json')