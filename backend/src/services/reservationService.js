import { findRoomById, getRooms, updateRoom } from '../repositories/roomRepository.js'
import { getReservations, saveReservation, updateReservation } from '../repositories/reservationRepository.js'
import { readDatabase } from '../repositories/dataRepository.js'

export async function createReservationRequest(payload) {
  const { user, date, time, motive } = payload

  if (!date || !time || !motive?.trim()) {
    throw new Error('Fecha, hora y motivo son obligatorios')
  }

  const reservation = {
    id: `reservation-${Date.now()}`,
    userId: user.id,
    userName: user.name,
    userRole: user.role,
    date,
    time,
    motive: motive.trim(),
    roomId: null,
    roomName: null,
    status: 'pending',
    createdAt: new Date().toISOString(),
    resolvedAt: null,
    adminNotes: '',
  }

  await saveReservation(reservation)
  return reservation
}

export async function getMyReservations(userId) {
  const reservations = await getReservations()
  return reservations.filter((reservation) => reservation.userId === userId)
}

export async function getPendingReservations() {
  const reservations = await getReservations()
  return reservations.filter((reservation) => reservation.status === 'pending')
}

export async function approveReservation(reservationId, roomId) {
  const room = await findRoomById(roomId)
  if (!room) {
    throw new Error('Salon no encontrado')
  }

  if (!room.available) {
    throw new Error('El salon seleccionado no esta disponible')
  }

  const reservations = await getReservations()
  const reservation = reservations.find((item) => item.id === reservationId)

  if (!reservation) {
    throw new Error('Solicitud no encontrada')
  }

  if (reservation.status !== 'pending') {
    throw new Error('La solicitud ya fue procesada')
  }

  await updateReservation(reservationId, (currentReservation) => {
    currentReservation.status = 'approved'
    currentReservation.roomId = room.id
    currentReservation.roomName = room.name
    currentReservation.resolvedAt = new Date().toISOString()
    currentReservation.adminNotes = 'Aprobada por el administrador'
  })

  await updateRoom(roomId, (currentRoom) => {
    currentRoom.available = false
  })

  return {
    ...reservation,
    status: 'approved',
    roomId: room.id,
    roomName: room.name,
  }
}

export async function rejectReservation(reservationId, notes = 'Rechazada por el administrador') {
  const reservations = await getReservations()
  const reservation = reservations.find((item) => item.id === reservationId)

  if (!reservation) {
    throw new Error('Solicitud no encontrada')
  }

  if (reservation.status !== 'pending') {
    throw new Error('La solicitud ya fue procesada')
  }

  await updateReservation(reservationId, (currentReservation) => {
    currentReservation.status = 'rejected'
    currentReservation.resolvedAt = new Date().toISOString()
    currentReservation.adminNotes = notes
  })

  return {
    ...reservation,
    status: 'rejected',
  }
}

export async function getDashboardSummary() {
  const database = await readDatabase()
  const rooms = database.rooms
  const reservations = database.reservations

  return {
    users: database.users.length + 1,
    rooms: {
      total: rooms.length,
      available: rooms.filter((room) => room.available).length,
      occupied: rooms.filter((room) => !room.available).length,
    },
    reservations: {
      total: reservations.length,
      pending: reservations.filter((reservation) => reservation.status === 'pending').length,
      approved: reservations.filter((reservation) => reservation.status === 'approved').length,
      rejected: reservations.filter((reservation) => reservation.status === 'rejected').length,
    },
  }
}