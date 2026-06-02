export default function ReservationFeed({ reservations, title, emptyMessage, adminMode, rooms, onApprove, onReject, onRoomSelect }) {
  return (
    <section className="panel card">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">{title}</span>
          <h2>{adminMode ? 'Gestión de solicitudes pendientes' : 'Estado de tus solicitudes'}</h2>
        </div>
      </div>

      <div className="reservation-list">
        {reservations.length === 0 && <p className="empty-state">{emptyMessage}</p>}

        {reservations.map((reservation) => (
          <article key={reservation.id} className="reservation-item">
            <div className="reservation-item-top">
              <div>
                <h3>{reservation.userName || reservation.motive}</h3>
                <p>
                  {reservation.date} · {reservation.time}
                </p>
              </div>
              <span className={`status-pill status-pill-${reservation.status}`}>
                {reservation.status === 'pending' ? 'Pendiente' : reservation.status === 'approved' ? 'Aprobada' : 'Rechazada'}
              </span>
            </div>

            <p className="reservation-motive">{reservation.motive}</p>

            {reservation.roomName && (
              <p className="assigned-room">Salon asignado: {reservation.roomName}</p>
            )}

            {adminMode && reservation.status === 'pending' && (
              <div className="admin-actions">
                <select
                  defaultValue=""
                  onChange={(event) => onRoomSelect(reservation.id, event.target.value)}
                >
                  <option value="" disabled>
                    Asignar salon disponible
                  </option>
                  {rooms.filter((room) => room.available).map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.name} - {room.building}
                    </option>
                  ))}
                </select>
                <div className="admin-action-buttons">
                  <button type="button" className="button button-success" onClick={() => onApprove(reservation.id)}>
                    Aprobar
                  </button>
                  <button type="button" className="button button-danger" onClick={() => onReject(reservation.id)}>
                    Rechazar
                  </button>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}