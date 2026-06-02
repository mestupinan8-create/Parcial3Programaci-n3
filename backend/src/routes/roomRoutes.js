import { Router } from 'express'
import { createRoomController, getRooms, updateRoomAvailability } from '../controllers/roomController.js'
import { requireAuth, requireRole } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/', requireAuth, getRooms)
router.post('/', requireAuth, requireRole(['admin']), createRoomController)
router.patch('/:roomId', requireAuth, requireRole(['admin']), updateRoomAvailability)

export default router