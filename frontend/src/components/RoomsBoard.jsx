const statusLabels = {
  true: 'Disponible',
  false: 'Ocupado',
}

export default function RoomsBoard({ rooms, onToggleRoom, isAdmin }) {
  return (
    <section className="panel card">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Salones registrados</span>
          <h2>Inventario de 10 salones</h2>
        </div>
      </div>

      <div className="rooms-grid">
        {rooms.map((room) => (
          <article key={room.id} className="room-card">
            <div className="room-card-header">
              <div>
                <h3>{room.name}</h3>
                <p>{room.building}</p>
              </div>
              <span className={room.available ? 'status-pill status-pill-ready' : 'status-pill status-pill-busy'}>
                {statusLabels[String(room.available)]}
              </span>
            </div>

            <div className="room-meta">
              <span>Capacidad {room.capacity}</span>
              <span>{room.equipment.join(' · ')}</span>
            </div>

            <p className="room-notes">{room.notes}</p>

            {isAdmin && (
              <button
                type="button"
                className={room.available ? 'button button-warning' : 'button button-success'}
                onClick={() => onToggleRoom(room)}
              >
                {room.available ? 'Marcar como ocupado' : 'Marcar como disponible'}
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}