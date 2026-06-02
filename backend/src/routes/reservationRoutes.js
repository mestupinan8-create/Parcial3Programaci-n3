import { Router } from 'express'
import {
  approve,
  createReservation,
  dashboard,
  myReservations,
  pendingReservations,
  reject,
} from '../controllers/reservationController.js'
import { requireAuth, requireRole } from '../middleware/authMiddleware.js'

const router = Router()

router.post('/', requireAuth, requireRole(['student', 'teacher']), createReservation)
router.get('/my', requireAuth, requireRole(['student', 'teacher']), myReservations)
router.get('/pending', requireAuth, requireRole(['admin']), pendingReservations)
router.patch('/:reservationId/approve', requireAuth, requireRole(['admin']), approve)
router.patch('/:reservationId/reject', requireAuth, requireRole(['admin']), reject)
router.get('/dashboard', requireAuth, requireRole(['admin']), dashboard)

export default router