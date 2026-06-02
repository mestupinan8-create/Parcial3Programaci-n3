import { addRoom, findRoomById, getRooms, updateRoom } from '../repositories/roomRepository.js'

export async function listRooms() {
  return getRooms()
}

export async function setRoomAvailability(roomId, available) {
  const room = await findRoomById(roomId)

  if (!room) {
    throw new Error('Salon no encontrado')
  }

  await updateRoom(roomId, (currentRoom) => {
    currentRoom.available = available
  })

  return { ...room, available }
}

export async function createRoom(payload) {
  const { name, building, capacity, equipment = [], notes = '' } = payload

  if (!name?.trim() || !building?.trim()) {
    throw new Error('Nombre y edificio son obligatorios')
  }

  const room = {
    id: `room-${Date.now()}`,
    name: name.trim(),
    building: building.trim(),
    capacity: Number(capacity) || 0,
    equipment,
    available: true,
    notes,
  }

  await addRoom(room)
  return room
}