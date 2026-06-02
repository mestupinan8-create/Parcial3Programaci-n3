import { Link, Navigate } from 'react-router-dom'
import AuthPanel from './AuthPanel.jsx'
import ReservationFeed from './ReservationFeed.jsx'
import ReservationForm from './ReservationForm.jsx'
import RoomsBoard from './RoomsBoard.jsx'
import SummaryStrip from './SummaryStrip.jsx'

export function RequireAccess({ account, roles, children }) {
  if (!account) {
    return <Navigate to="/acceso" replace />
  }

  if (roles && !roles.includes(account.role)) {
    return <Navigate to="/panel" replace />
  }

  return children
}

export function LandingPage() {
  return (
    <main className="page-shell page-hero card">
      <div className="page-hero-copy">
        <span className="eyebrow">Sistema de reservas de salones</span>
        <h2>Una experiencia clara para solicitar, aprobar y asignar salones.</h2>
        <p>
          El sistema separa el flujo por roles para que cada usuario vea sólo lo que puede hacer:
          estudiantes y profesores crean reservas, mientras el administrador administra salones y solicitudes.
        </p>
        <div className="hero-actions">
          <Link to="/acceso" className="button button-primary">
            Empezar ahora
          </Link>
          <Link to="/panel" className="button button-secondary">
            Ver panel
          </Link>
        </div>
      </div>

      <div className="feature-grid">
        <article className="feature-card feature-card-student">
          <span>Rol estudiante/profesor</span>
          <strong>Crear solicitudes y seguir el estado de la reserva.</strong>
        </article>
        <article className="feature-card feature-card-admin">
          <span>Rol administrador</span>
          <strong>Aprobar solicitudes y asignar salones disponibles.</strong>
        </article>
        <article className="feature-card feature-card-data">
          <span>Persistencia local</span>
          <strong>Datos guardados en un archivo JSON simple de mantener.</strong>
        </article>
      </div>
    </main>
  )
}

export function AccessPage({ authMode, authAction, setAuthMode, setAuthAction, authForm, setAuthForm, onSubmit, authError, isLoading }) {
  return (
    <main className="page-shell">
      <section className="page-intro card">
        <div>
          <span className="eyebrow">Acceso al sistema</span>
          <h2>Ingresa o registra una cuenta según tu rol.</h2>
        </div>
        <p>
          El administrador tiene credenciales únicas. Estudiantes y profesores pueden registrarse o iniciar sesión.
        </p>
      </section>

      <AuthPanel
        authMode={authMode}
        authAction={authAction}
        setAuthMode={setAuthMode}
        setAuthAction={setAuthAction}
        authForm={authForm}
        setAuthForm={setAuthForm}
        onSubmit={onSubmit}
        authError={authError}
        isLoading={isLoading}
      />
    </main>
  )
}

export function DashboardPage({ isParticipant, isAdmin, summary }) {
  return (
    <main className="page-shell">
      <section className="page-intro card">
        <div>
          <span className="eyebrow">Panel principal</span>
          <h2>Explora sólo las acciones disponibles para tu rol.</h2>
        </div>
        <p>
          Aquí tienes un acceso rápido a las tareas más frecuentes del sistema.
        </p>
      </section>

      <SummaryStrip summary={summary} />

      <div className="route-card-grid">
        {isParticipant && (
          <>
            <Link to="/reservas/nueva" className="route-card route-card-participant">
              <span>Solicitud rápida</span>
              <strong>Crear una nueva reserva</strong>
              <p>Formulario guiado para fecha, hora y motivo.</p>
            </Link>
            <Link to="/reservas/mias" className="route-card route-card-tracking">
              <span>Seguimiento</span>
              <strong>Ver mis reservas</strong>
              <p>Revisa si la solicitud fue aprobada y qué salon quedó asignado.</p>
            </Link>
          </>
        )}

        {isAdmin && (
          <>
            <Link to="/admin/solicitudes" className="route-card route-card-admin">
              <span>Administración</span>
              <strong>Revisar solicitudes pendientes</strong>
              <p>Aprobar o rechazar y asignar un salon disponible.</p>
            </Link>
            <Link to="/admin/salones" className="route-card route-card-room">
              <span>Operación</span>
              <strong>Gestionar salones disponibles</strong>
              <p>Cambiar disponibilidad de cada salon desde una vista clara.</p>
            </Link>
          </>
        )}

        <Link to="/salones" className="route-card route-card-catalog">
          <span>Catálogo</span>
          <strong>Ver salones registrados</strong>
          <p>Explora los 10 salones ya cargados en el sistema.</p>
        </Link>
      </div>
    </main>
  )
}

export function ParticipantReservationsPage({ reservationForm, setReservationForm, handleReservationSubmit, loadingRequest, account, reservations, availableRooms }) {
  return (
    <main className="page-shell page-grid-two">
      <ReservationForm
        form={reservationForm}
        setForm={setReservationForm}
        onSubmit={handleReservationSubmit}
        isLoading={loadingRequest}
        disabled={!account}
      />

      <ReservationFeed
        title="Mis reservas"
        emptyMessage="Todavía no has enviado solicitudes."
        reservations={reservations}
        rooms={availableRooms}
        adminMode={false}
      />
    </main>
  )
}

export function MyReservationsPage({ reservations, availableRooms }) {
  return (
    <main className="page-shell">
      <section className="page-intro card">
        <div>
          <span className="eyebrow">Seguimiento</span>
          <h2>Consulta aquí el estado de tus solicitudes.</h2>
        </div>
        <p>
          Si el administrador aprueba tu solicitud, aquí verás el salon asignado.
        </p>
      </section>

      <ReservationFeed
        title="Historial personal"
        emptyMessage="Todavía no tienes reservas registradas."
        reservations={reservations}
        rooms={availableRooms}
        adminMode={false}
      />
    </main>
  )
}

export function RoomsPage({ rooms, isAdmin, onToggleRoom }) {
  return (
    <main className="page-shell">
      <section className="page-intro card">
        <div>
          <span className="eyebrow">Salones</span>
          <h2>Inventario de salones disponibles en el sistema.</h2>
        </div>
        <p>
          Cada salón tiene capacidad, edificio y estado de ocupación.
        </p>
      </section>

      <RoomsBoard rooms={rooms} isAdmin={isAdmin} onToggleRoom={onToggleRoom} />
    </main>
  )
}

export function AdminRequestsPage({ reservations, availableRooms, handleApproveReservation, handleRejectReservation, handleRoomSelect, rooms, isAdmin, onToggleRoom }) {
  return (
    <main className="page-shell page-grid-two">
      <section className="page-intro card full-span">
        <div>
          <span className="eyebrow">Gestión administrativa</span>
          <h2>Aprueba o rechaza solicitudes pendientes.</h2>
        </div>
        <p>
          Asigna un salón disponible antes de aprobar para mantener el inventario consistente.
        </p>
      </section>

      <ReservationFeed
        title="Solicitudes pendientes"
        emptyMessage="No hay solicitudes pendientes por ahora."
        reservations={reservations}
        rooms={availableRooms}
        adminMode
        onApprove={handleApproveReservation}
        onReject={handleRejectReservation}
        onRoomSelect={handleRoomSelect}
      />

      <RoomsBoard rooms={rooms} onToggleRoom={onToggleRoom} isAdmin={isAdmin} />
    </main>
  )
}

export function AdminRoomsPage({ rooms, isAdmin, onToggleRoom }) {
  return (
    <main className="page-shell">
      <section className="page-intro card">
        <div>
          <span className="eyebrow">Gestión de salones</span>
          <h2>Modifica el estado operativo de cada salón.</h2>
        </div>
        <p>
          Una vista directa para cambiar disponibilidad sin mezclar otras tareas.
        </p>
      </section>

      <RoomsBoard rooms={rooms} onToggleRoom={onToggleRoom} isAdmin={isAdmin} />
    </main>
  )
}