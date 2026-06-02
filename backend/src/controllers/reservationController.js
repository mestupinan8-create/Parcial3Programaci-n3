import {
  approveReservation,
  createReservationRequest,
  getDashboardSummary,
  getMyReservations,
  getPendingReservations,
  rejectReservation,
} from '../services/reservationService.js'

export async function createReservation(request, response, next) {
  try {
    const reservation = await createReservationRequest({
      user: request.account,
      ...request.body,
    })

    response.status(201).json({ success: true, data: reservation })
  } catch (error) {
    next(error)
  }
}

export async function myReservations(request, response, next) {
  try {
    const reservations = await getMyReservations(request.account.id)
    response.json({ success: true, data: reservations })
  } catch (error) {
    next(error)
  }
}

export async function pendingReservations(_request, response, next) {
  try {
    const reservations = await getPendingReservations()
    response.json({ success: true, data: reservations })
  } catch (error) {
    next(error)
  }
}

export async function approve(request, response, next) {
  try {
    const reservation = await approveReservation(request.params.reservationId, request.body.roomId)
    response.json({ success: true, data: reservation })
  } catch (error) {
    next(error)
  }
}

export async function reject(request, response, next) {
  try {
    const reservation = await rejectReservation(request.params.reservationId, request.body.notes)
    response.json({ success: true, data: reservation })
  } catch (error) {
    next(error)
  }
}

export async function dashboard(_request, response, next) {
  try {
    const summary = await getDashboardSummary()
    response.json({ success: true, data: summary })
  } catch (error) {
    next(error)
  }
}