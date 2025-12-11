import { useMemo, useState } from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'

const upcomingEvents = [
  {
    title: 'Smile Caravan: Bahir Dar',
    date: '2026-01-18',
    location: 'Bahir Dar Teaching Hospital',
    description:
      'Weekend outreach providing sealants, fluoride varnish, and oral-hygiene coaching for 300 youth.',
  },
  {
    title: 'Radiography Masterclass',
    date: '2026-02-06',
    location: 'AAU Simulation Center',
    description:
      'Hands-on CBCT interpretation lab hosted by visiting radiologists and prosthodontics faculty.',
  },
  {
    title: 'Oral Cancer Screening Week',
    date: '2026-02-22',
    location: 'Addis Ababa Community Clinics',
    description:
      'Students rotate through neighborhood clinics offering free screenings and tobacco-use counseling.',
  },
  {
    title: 'Global Oral Health Night',
    date: '2026-03-04',
    location: 'Main Auditorium',
    description:
      'Panels with alumni dentists and NGOs discussing cleft-care access, tele-dentistry, and funding.',
  },
  {
    title: 'EDSA Smile Summit 2026',
    date: '2026-04-11',
    location: 'Campus Commons',
    description:
      'Flagship conference convening students, dentists, and public-health leaders to map oral-care access.',
  },
]

const formatDate = (value) =>
  new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(typeof value === 'string' ? new Date(value) : value)

const calendarKey = (date) => date.toLocaleDateString('en-CA')

function Events() {
  const [selectedDate, setSelectedDate] = useState(new Date())

  const highlightedDates = useMemo(
    () =>
      new Set(upcomingEvents.map((event) => calendarKey(new Date(event.date)))),
    [],
  )

  return (
    <section>
      <div className="page-section">
        <h2 className="section-title">Events calendar</h2>
        <div className="calendar-wrapper">
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            tileClassName={({ date }) =>
              highlightedDates.has(calendarKey(date))
                ? 'calendar-has-event'
                : undefined
            }
          />
          <p className="event-meta">
            Selected date: {formatDate(selectedDate)}
          </p>
        </div>
      </div>

      <div className="page-section">
        <h2 className="section-title">Upcoming highlights</h2>
        <div className="card-grid">
          {upcomingEvents.map((event) => (
            <article key={event.title} className="event-card">
              <p className="tag">{formatDate(event.date)}</p>
              <h4>{event.title}</h4>
              <p className="event-meta">{event.location}</p>
              <p>{event.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Events
