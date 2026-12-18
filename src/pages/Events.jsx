import PageHeader from '../components/PageHeader.jsx'
import EventCard from '../components/EventCard.jsx'
import { events } from '../data/events.js'
import { byDate, isUpcoming } from '../utils.js'

export default function Events() {
  const upcoming = events.filter((e) => !e.past && isUpcoming(e.date)).sort(byDate)
  const past = events.filter((e) => e.past || !isUpcoming(e.date)).sort((a, b) => byDate(b, a))

  return (
    <>
      <PageHeader eyebrow="Calendar" title="Events" subtitle="Festivals, talks, workshops and gatherings, open to the whole NTU community." />
      <section className="section">
        <div className="container">
          <h2>Upcoming</h2>
          {upcoming.length ? (
            <div className="stack">{upcoming.map((e) => <EventCard key={e.id} event={e} />)}</div>
          ) : (
            <p>No upcoming events right now. Follow us on Instagram for the next announcement.</p>
          )}
        </div>
      </section>
      {past.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <h2>Past events</h2>
            <div className="stack">{past.map((e) => <EventCard key={e.id} event={e} past />)}</div>
          </div>
        </section>
      )}
    </>
  )
}
