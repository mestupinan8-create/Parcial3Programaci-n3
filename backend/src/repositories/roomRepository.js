import { readDatabase, updateDatabase } from './dataRepository.js'

export async function getRooms() {
  const database = await readDatabase()
  return database.rooms
}

export async function findRoomById(roomId) {
  const database = await readDatabase()
  return database.rooms.find((room) => room.id === roomId) ?? null
}

export async function updateRoom(roomId, updater) {
  return updateDatabase((database) => {
    const room = database.rooms.find((item) => item.id === roomId)

    if (room) {
      updater(room)
    }
  })
}

export async function addRoom(room) {
  return updateDatabase((database) => {
    database.rooms.push(room)
  })
}