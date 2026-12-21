import { useState } from 'react'
import ThemeIcon from '../components/ThemeIcon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { site } from '../data/site.js'

const topics = ['Membership', 'Support NTUIA / fundraising', 'Partnership or sponsorship', 'Question about an event', 'Something else']
const empty = { name: '', email: '', topic: topics[0], message: '' }

// Messages are sent through FormSubmit (https://formsubmit.co) to the inbox linked
// to site.contactFormId. No email address is stored in the site's code.
export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const ready = Boolean(site.contactFormId)

  const submit = async (e) => {
    e.preventDefault()
    if (!ready || status === 'sending') return
    const botcheck = e.target.elements.botcheck?.checked
    if (botcheck) return
    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.contactFormId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `NTUIA website: ${form.topic}`,
          _template: 'table',
          _captcha: 'false',
          _replyto: form.email,
          name: form.name,
          email: form.email,
          topic: form.topic,
          message: form.message,
        }),
      })
      const data = await res.json()
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || 'Send failed')
      setStatus('sent')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch" subtitle="Join as a member, propose a partnership, or ask the committee a question." />
      <section className="section">
        <div className="container split">
          <div className="split__aside">
            <p className="eyebrow">Reach the committee</p>
            <dl className="contact__list">
              <dt>Message us</dt>
              <dd>Use the form and the committee will reply to the email address you give.</dd>
              <dt>Address</dt>
              <dd>{site.address}</dd>
              <dt>Membership</dt>
              <dd>Free and open to all NTU students, staff and friends of India.</dd>
            </dl>
          </div>
          <form className="card form" onSubmit={submit}>
            <h2>Send a message</h2>
            <p className="form__hint"><span className="req" aria-hidden="true">*</span> Required</p>
            <label htmlFor="c-name"><span>Name <span className="req" aria-hidden="true">*</span></span><input id="c-name" name="name" value={form.name} onChange={update} required autoComplete="name" /></label>
            <label htmlFor="c-email"><span>Your email <span className="req" aria-hidden="true">*</span></span><input id="c-email" type="email" name="email" value={form.email} onChange={update} required autoComplete="email" /></label>
            <label htmlFor="c-topic">Topic
              <select id="c-topic" name="topic" value={form.topic} onChange={update}>
                {topics.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label htmlFor="c-message"><span>Message <span className="req" aria-hidden="true">*</span></span><textarea id="c-message" name="message" rows="6" value={form.message} onChange={update} required /></label>
            <input type="checkbox" name="botcheck" className="form__trap" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            <button type="submit" className="btn btn--primary" disabled={!ready || status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p className={`form__status form__status--${ready ? status : 'off'}`} role="status" aria-live="polite">
              {!ready && 'The contact form is being set up. Please check back soon.'}
              {ready && status === 'sent' && 'Thank you. Your message has been sent to the NTUIA committee.'}
              {ready && status === 'error' && 'Your message could not be sent. Please check your connection and try again.'}
            </p>
          </form>
        </div>
      </section>


      <section className="section">
        <div className="container">
          <div className="card support-ntuia">
            <p className="eyebrow support-ntuia__eyebrow"><span className="support-ntuia__icon"><ThemeIcon name="heart" label="Support NTUIA" /></span> Support NTUIA</p>
            <h2>Help us support students at NTU.</h2>
            <p>
              NTUIA is a student-run club at National Taiwan University. Contributions and
              sponsorship help us run cultural programmes and events, welcome and support new
              students arriving in Taiwan, and keep our activities free or affordable for
              everyone.
            </p>
            <p>
              To contribute or sponsor an activity, contact us through the form above (choose
              “Support NTUIA / fundraising”) or message us on Instagram at{' '}
              <a href="https://www.instagram.com/ntu_india_association/" target="_blank" rel="noreferrer">
                @ntu_india_association
              </a>
              . We will share the current contribution details and acknowledge supporters with
              thanks.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="split__aside">
            <p className="eyebrow">India Taipei Association</p>
            <h2>Contact ITA</h2>
            <p>For passport, visa and consular services, please contact the India Taipei Association (ITA) directly. NTUIA is a student association and cannot process consular applications.</p>
          </div>
          <dl className="contact__list">
            <dt>Address</dt>
            <dd>Suite 1708, 17F, No. 333, Section 1, Keelung Road, Xinyi District, Taipei 110, Taiwan</dd>
            <dt>General enquiries</dt>
            <dd><a href="tel:+886227295154">+886-2-2729-5154</a> · <a href="mailto:inf.ita@mea.gov.in">inf.ita@mea.gov.in</a></dd>
            <dt>Visa, passport and consular</dt>
            <dd><a href="tel:+886227576112">+886-2-2757-6112</a> (telephone queries 3:30 pm to 5:00 pm) · <a href="mailto:secycons1.ita@mea.gov.in">secycons1.ita@mea.gov.in</a> · <a href="mailto:secycons2.ita@mea.gov.in">secycons2.ita@mea.gov.in</a></dd>
            <dt>Consular timings</dt>
            <dd>Monday to Friday, except ITA holidays. Submission of applications: 9:30 am to 12:00 noon. Collection of documents: 3:30 pm to 5:15 pm.</dd>
            <dt>Website</dt>
            <dd><a href="https://www.india.org.tw/page/contact/" target="_blank" rel="noreferrer">india.org.tw</a></dd>
          </dl>
        </div>
      </section>
    </>
  )
}
