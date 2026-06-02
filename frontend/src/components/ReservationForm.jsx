export default function ReservationForm({ form, setForm, onSubmit, isLoading, disabled }) {
  return (
    <section className="panel card">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Solicitud de reserva</span>
          <h2>Solicita tu salon en pocos pasos</h2>
        </div>
      </div>

      <form className="reservation-form" onSubmit={onSubmit}>
        <label>
          Fecha
          <input
            type="date"
            value={form.date}
            onChange={(event) => setForm({ ...form, date: event.target.value })}
            disabled={disabled}
          />
        </label>

        <label>
          Hora
          <input
            type="time"
            value={form.time}
            onChange={(event) => setForm({ ...form, time: event.target.value })}
            disabled={disabled}
          />
        </label>

        <label className="full-width">
          Motivo de la reserva
          <textarea
            rows="4"
            value={form.motive}
            onChange={(event) => setForm({ ...form, motive: event.target.value })}
            placeholder="Ej. tutoría de proyecto final, clase especial, asesoría académica"
            disabled={disabled}
          />
        </label>

        <div className="form-actions full-width">
          <button className="button button-primary" type="submit" disabled={isLoading || disabled}>
            {isLoading ? 'Enviando...' : 'Enviar solicitud'}
          </button>
          <p className="helper-text">
            La solicitud llegará al panel del administrador para revisión y asignación de salon.
          </p>
        </div>
      </form>
    </section>
  )
}