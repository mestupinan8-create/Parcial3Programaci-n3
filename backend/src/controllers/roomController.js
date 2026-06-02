import { createRoom, listRooms, setRoomAvailability } from '../services/roomService.js'

export async function getRooms(_request, response, next) {
  try {
    const rooms = await listRooms()
    response.json({ success: true, data: rooms })
  } catch (error) {
    next(error)
  }
}

export async function createRoomController(request, response, next) {
  try {
    const room = await createRoom(request.body)
    response.status(201).json({ success: true, data: room })
  } catch (error) {
    next(error)
  }
}

export async function updateRoomAvailability(request, response, next) {
  try {
    const room = await setRoomAvailability(request.params.roomId, Boolean(request.body.available))
    response.json({ success: true, data: room })
  } catch (error) {
    next(error)
  }
}