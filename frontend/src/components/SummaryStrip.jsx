export default function SummaryStrip({ summary }) {
  const cards = [
    { label: 'Salones disponibles', value: summary.rooms.available },
    { label: 'Solicitudes pendientes', value: summary.reservations.pending },
    { label: 'Aprobadas', value: summary.reservations.approved },
    { label: 'Usuarios activos', value: summary.users },
  ]

  return (
    <section className="summary-strip">
      {cards.map((card) => (
        <article key={card.label} className="summary-card">
          <span>{card.label}</span>
          <strong>{card.value}</strong>
        </article>
      ))}
    </section>
  )
}