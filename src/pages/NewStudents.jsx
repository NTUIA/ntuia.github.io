import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import ThemeIcon from '../components/ThemeIcon.jsx'
import { arcApplyUrl, checklistGroups, faqs, quickCards } from '../data/newStudents.js'

export default function NewStudents() {
  const [done, setDone] = useState({})
  const [filter, setFilter] = useState('all')

  const allItems = useMemo(
    () => checklistGroups.flatMap((g) => g.items.map((item) => ({ ...item, group: g.id }))),
    [],
  )
  const doneCount = allItems.filter((item) => done[`${item.group}:${item.title}`]).length

  const toggle = (key) => setDone((d) => ({ ...d, [key]: !d[key] }))

  return (
    <>
      <PageHeader
        eyebrow="Welcome, 115-2 · 歡迎來到臺大"
        title="Welcome to NTU, 115-2."
        subtitle="Coming to National Taiwan University this semester? Start here — documents, money, SIM, EasyCard, YouBike, ARC and the small things that make week one easier."
      />

      <section className="section new-students__quick">
        <div className="container">
          <div className="grid grid--2">
            {quickCards.map((card) => (
              <article key={card.title} className="card new-students__card">
                <span className="new-students__icon"><ThemeIcon name={card.icon} label={card.title} /></span>
                <h2>{card.title}</h2>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="checklist">
        <div className="container">
          <div className="section__head">
            <div>
              <p className="eyebrow">Arrival checklist</p>
              <h2>Your 115-2 checklist.</h2>
            </div>
            <p className="new-students__progress" aria-live="polite">
              {doneCount} of {allItems.length} done
            </p>
          </div>

          <div className="new-students__filters" role="group" aria-label="Filter checklist">
            <button type="button" className={filter === 'all' ? 'is-active' : ''} onClick={() => setFilter('all')}>
              <span className="new-students__badge"><ThemeIcon name="checklist" /></span> All
            </button>
            {checklistGroups.map((g) => (
              <button
                key={g.id}
                type="button"
                className={filter === g.id ? 'is-active' : ''}
                onClick={() => setFilter(g.id)}
              >
                <span className="new-students__badge"><ThemeIcon name={g.icon} /></span> {g.title}
              </button>
            ))}
          </div>

          <div className="new-students__progress-bar" aria-hidden="true">
            <span style={{ width: `${allItems.length ? (doneCount / allItems.length) * 100 : 0}%` }} />
          </div>

          {checklistGroups
            .filter((g) => filter === 'all' || filter === g.id)
            .map((g) => (
              <div key={g.id} className="new-students__group">
                <h3><span className="new-students__badge"><ThemeIcon name={g.icon} /></span> {g.title}</h3>
                <ul className="new-students__list">
                  {g.items.map((item) => {
                    const key = `${g.id}:${item.title}`
                    return (
                      <li key={key} className={done[key] ? 'is-done' : ''}>
                        <label>
                          <input type="checkbox" checked={!!done[key]} onChange={() => toggle(key)} />
                          <span className="new-students__icon"><ThemeIcon name={item.icon} label={item.title} /></span>
                          <span>
                            <strong>{item.title}</strong>
                            <small>{item.detail}</small>
                          </span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card new-students__arc">
            <span className="new-students__icon"><ThemeIcon name="idcard" label="ARC identity card" /></span>
            <div>
              <p className="eyebrow">ARC registration</p>
              <h2>Apply for your ARC online.</h2>
              <p>
                Apply through the National Immigration Agency student system within 30 days of
                entering Taiwan on a resident visa. For proof of enrolment, download your
                enrolment letter from NTU ePortfolio: myNTU → Students → NTU ePortfolio → Basic
                Information → “Print Enrollment Proof”.
              </p>
              <a className="btn btn--primary" href={arcApplyUrl} target="_blank" rel="noreferrer">
                Open ARC registration
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="faq">
        <div className="container">
          <p className="eyebrow">Basic FAQ</p>
          <h2>Questions every new student asks.</h2>
          <div className="new-students__faqs">
            {faqs.map((faq) => (
              <details key={faq.q} className="new-students__faq">
                <summary>
                  <span className="new-students__badge"><ThemeIcon name={faq.icon} /></span> {faq.q}
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
          <p className="meta">
            Rules and fees can change — always confirm the latest details with NTU OIA, the
            National Immigration Agency and your department.
          </p>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <div>
            <p className="eyebrow eyebrow--light">We are glad you are here</p>
            <h2>See you on campus, 115-2.</h2>
            <p>
              Follow NTUIA for welcome announcements, and reach out if you are stuck on any step
              above. A home for Indian students at NTU — now including you.
            </p>
          </div>
          <div className="cta__actions">
            <a
              className="btn btn--light"
              href="https://www.instagram.com/ntu_india_association/"
              target="_blank"
              rel="noreferrer"
            >
              Follow @ntu_india_association
            </a>
            <Link reloadDocument to="/contact" className="btn btn--outline">
              Contact NTUIA
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
