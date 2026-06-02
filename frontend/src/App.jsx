import { useEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import { apiRequest } from './api/client.js'
import AppNavbar from './components/AppNavbar.jsx'
import {
  AccessPage,
  AdminRequestsPage,
  AdminRoomsPage,
  DashboardPage,
  LandingPage,
  MyReservationsPage,
  ParticipantReservationsPage,
  RequireAccess,
  RoomsPage,
} from './components/RouteViews.jsx'

const INITIAL_SUMMARY = {
  users: 0,
  rooms: { total: 0, available: 0, occupied: 0 },
  reservations: { total: 0, pending: 0, approved: 0, rejected: 0 },
}

function App() {
  const navigate = useNavigate()
  const [token, setToken] = useState(() => localStorage.getItem('reservation-token') || '')
  const [account, setAccount] = useState(null)
  const [rooms, setRooms] = useState([])
  const [reservations, setReservations] = useState([])
  const [summary, setSummary] = useState(INITIAL_SUMMARY)
  const [authMode, setAuthMode] = useState('student')
  const [authAction, setAuthAction] = useState('register')
  const [authForm, setAuthForm] = useState({ name: '', email: '', username: 'admin', password: '', role: 'student' })
  const [reservationForm, setReservationForm] = useState({ date: '', time: '', motive: '' })
  const [selectedRooms, setSelectedRooms] = useState({})
  const [feedback, setFeedback] = useState('')
  const [authError, setAuthError] = useState('')
  const [loadingState, setLoadingState] = useState({ auth: false, request: false, adminAction: false })

  const isAdmin = account?.role === 'admin'
  const isParticipant = account?.role === 'student' || account?.role === 'teacher'
  const availableRooms = useMemo(() => rooms.filter((room) => room.available), [rooms])

  async function loadWorkspace(currentToken = token) {
    if (!currentToken) {
      setAccount(null)
      setRooms([])
      setReservations([])
      setSummary(INITIAL_SUMMARY)
      return null
    }

    const accountData = await apiRequest('/auth/me', { token: currentToken })
    const roomData = await apiRequest('/rooms', { token: currentToken })

    setAccount(accountData)
    setRooms(roomData)

    if (accountData.role === 'admin') {
      const [summaryData, pendingData] = await Promise.all([
        apiRequest('/reservations/dashboard', { token: currentToken }),
        apiRequest('/reservations/pending', { token: currentToken }),
      ])

      setSummary(summaryData)
      setReservations(pendingData)
    } else {
      const myReservations = await apiRequest('/reservations/my', { token: currentToken })
      setReservations(myReservations)
      setSummary({
        users: 3,
        rooms: {
          total: roomData.length,
          available: roomData.filter((room) => room.available).length,
          occupied: roomData.filter((room) => !room.available).length,
        },
        reservations: {
          total: myReservations.length,
          pending: myReservations.filter((reservation) => reservation.status === 'pending').length,
          approved: myReservations.filter((reservation) => reservation.status === 'approved').length,
          rejected: myReservations.filter((reservation) => reservation.status === 'rejected').length,
        },
      })
    }

    return accountData
  }

  useEffect(() => {
    loadWorkspace().catch(() => {
      localStorage.removeItem('reservation-token')
      setToken('')
      setAccount(null)
      setRooms([])
      setReservations([])
      setSummary(INITIAL_SUMMARY)
    })
  }, [])

  useEffect(() => {
    if (authMode === 'admin') {
      setAuthAction('login')
      setAuthForm({ name: '', email: '', username: 'admin', password: '', role: 'student' })
    } else {
      setAuthAction('register')
      setAuthForm((current) => ({ ...current, username: '', role: current.role || 'student' }))
    }
    setAuthError('')
  }, [authMode])

  useEffect(() => {
    if (!feedback) {
      return undefined
    }

    const timer = window.setTimeout(() => setFeedback(''), 3000)
    return () => window.clearTimeout(timer)
  }, [feedback])

  async function handleAuthSubmit(event) {
    event.preventDefault()

    try {
      setLoadingState((current) => ({ ...current, auth: true }))
      setAuthError('')

      const isAdminLogin = authMode === 'admin'
      const endpoint = isAdminLogin || authAction === 'login' ? '/auth/login' : '/auth/register'
      const payload = isAdminLogin
        ? { role: 'admin', username: authForm.username, password: authForm.password }
        : authAction === 'register'
          ? { role: authForm.role, name: authForm.name, email: authForm.email, password: authForm.password }
          : { role: authForm.role, email: authForm.email, password: authForm.password }

      const result = await apiRequest(endpoint, { method: 'POST', body: payload })
      const nextToken = result.token

      setToken(nextToken)
      localStorage.setItem('reservation-token', nextToken)
      const accountData = await loadWorkspace(nextToken)

      if (accountData?.role === 'admin') {
        navigate('/admin/solicitudes')
      } else {
        navigate('/panel')
      }

      setFeedback(isAdminLogin ? 'Administrador autenticado correctamente' : authAction === 'register' ? 'Cuenta creada y sesión iniciada' : 'Sesión iniciada correctamente')
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Error de autenticacion')
    } finally {
      setLoadingState((current) => ({ ...current, auth: false }))
    }
  }

  async function handleReservationSubmit(event) {
    event.preventDefault()

    try {
      setLoadingState((current) => ({ ...current, request: true }))
      const createdReservation = await apiRequest('/reservations', {
        method: 'POST',
        token,
        body: reservationForm,
      })

      setReservations((current) => [createdReservation, ...current])
      setReservationForm({ date: '', time: '', motive: '' })
      setFeedback('Solicitud enviada al administrador')
      navigate('/reservas/mias')
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'No se pudo enviar la solicitud')
    } finally {
      setLoadingState((current) => ({ ...current, request: false }))
    }
  }

  async function handleToggleRoom(room) {
    try {
      setLoadingState((current) => ({ ...current, adminAction: true }))
      await apiRequest(`/rooms/${room.id}`, {
        method: 'PATCH',
        token,
        body: { available: !room.available },
      })
      await loadWorkspace()
      setFeedback(`Salon ${room.name} actualizado`)
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'No se pudo actualizar el salon')
    } finally {
      setLoadingState((current) => ({ ...current, adminAction: false }))
    }
  }

  async function handleApproveReservation(reservationId) {
    const roomId = selectedRooms[reservationId]

    if (!roomId) {
      setFeedback('Selecciona un salon antes de aprobar')
      return
    }

    try {
      setLoadingState((current) => ({ ...current, adminAction: true }))
      await apiRequest(`/reservations/${reservationId}/approve`, {
        method: 'PATCH',
        token,
        body: { roomId },
      })
      setSelectedRooms((current) => {
        const nextState = { ...current }
        delete nextState[reservationId]
        return nextState
      })
      await loadWorkspace()
      setFeedback('Solicitud aprobada y salon asignado')
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'No se pudo aprobar la solicitud')
    } finally {
      setLoadingState((current) => ({ ...current, adminAction: false }))
    }
  }

  async function handleRejectReservation(reservationId) {
    try {
      setLoadingState((current) => ({ ...current, adminAction: true }))
      await apiRequest(`/reservations/${reservationId}/reject`, {
        method: 'PATCH',
        token,
        body: { notes: 'Rechazada por ajuste de disponibilidad' },
      })
      await loadWorkspace()
      setFeedback('Solicitud rechazada')
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'No se pudo rechazar la solicitud')
    } finally {
      setLoadingState((current) => ({ ...current, adminAction: false }))
    }
  }

  function handleRoomSelect(reservationId, roomId) {
    setSelectedRooms((current) => ({ ...current, [reservationId]: roomId }))
  }

  function handleLogout() {
    localStorage.removeItem('reservation-token')
    setToken('')
    setAccount(null)
    setRooms([])
    setReservations([])
    setSummary(INITIAL_SUMMARY)
    setSelectedRooms({})
    navigate('/')
  }

  return (
    <div className="app-shell">
      <AppNavbar account={account} onLogout={handleLogout} />
      {feedback && <div className="notification">{feedback}</div>}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/acceso"
          element={(
            <AccessPage
              authMode={authMode}
              authAction={authAction}
              setAuthMode={setAuthMode}
              setAuthAction={setAuthAction}
              authForm={authForm}
              setAuthForm={setAuthForm}
              onSubmit={handleAuthSubmit}
              authError={authError}
              isLoading={loadingState.auth}
            />
          )}
        />
        <Route
          path="/panel"
          element={(
            <RequireAccess account={account}>
              <DashboardPage isParticipant={isParticipant} isAdmin={isAdmin} summary={summary} />
            </RequireAccess>
          )}
        />
        <Route
          path="/reservas/nueva"
          element={(
            <RequireAccess account={account} roles={['student', 'teacher']}>
              <ParticipantReservationsPage
                reservationForm={reservationForm}
                setReservationForm={setReservationForm}
                handleReservationSubmit={handleReservationSubmit}
                loadingRequest={loadingState.request}
                account={account}
                reservations={reservations}
                availableRooms={availableRooms}
              />
            </RequireAccess>
          )}
        />
        <Route
          path="/reservas/mias"
          element={(
            <RequireAccess account={account} roles={['student', 'teacher']}>
              <MyReservationsPage reservations={reservations} availableRooms={availableRooms} />
            </RequireAccess>
          )}
        />
        <Route
          path="/salones"
          element={(
            <RequireAccess account={account}>
              <RoomsPage rooms={rooms} isAdmin={isAdmin} onToggleRoom={handleToggleRoom} />
            </RequireAccess>
          )}
        />
        <Route path="/admin" element={<Navigate to="/admin/solicitudes" replace />} />
        <Route
          path="/admin/solicitudes"
          element={(
            <RequireAccess account={account} roles={['admin']}>
              <AdminRequestsPage
                reservations={reservations}
                availableRooms={availableRooms}
                handleApproveReservation={handleApproveReservation}
                handleRejectReservation={handleRejectReservation}
                handleRoomSelect={handleRoomSelect}
                rooms={rooms}
                isAdmin={isAdmin}
                onToggleRoom={handleToggleRoom}
              />
            </RequireAccess>
          )}
        />
        <Route
          path="/admin/salones"
          element={(
            <RequireAccess account={account} roles={['admin']}>
              <AdminRoomsPage rooms={rooms} isAdmin={isAdmin} onToggleRoom={handleToggleRoom} />
            </RequireAccess>
          )}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
