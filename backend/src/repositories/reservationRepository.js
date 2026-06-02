import { readDatabase, updateDatabase } from './dataRepository.js'

export async function getReservations() {
  const database = await readDatabase()
  return database.reservations
}

export async function saveReservation(reservation) {
  return updateDatabase((database) => {
    database.reservations.push(reservation)
    database.meta.nextReservationId += 1
  })
}

export async function updateReservation(reservationId, updater) {
  return updateDatabase((database) => {
    const reservation = database.reservations.find((item) => item.id === reservationId)

    if (reservation) {
      updater(reservation)
    }
  })
}