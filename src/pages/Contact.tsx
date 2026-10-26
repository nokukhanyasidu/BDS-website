import { useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, LoaderCircle, Mail, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import CTA from '../components/CTA'
import { budgetOptions, serviceOptions } from '../data'

type SubmissionState = 'idle' | 'loading' | 'success' | 'error'

export default function Contact() {
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const submissionInProgress = useRef(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submissionInProgress.current) return

    const form = event.currentTarget
    if (!form.reportValidity()) return

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
    if (!accessKey) {
      setErrorMessage('The enquiry form is not configured yet. Please email hello@berghdigitalsolutions.co.za directly.')
      setSubmissionState('error')
      return
    }

    submissionInProgress.current = true
    setSubmissionState('loading')
    setErrorMessage('')
    try {
      const formData = new FormData(form)
      const payload = Object.fromEntries(formData.entries())
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ ...payload, access_key: accessKey }),
      })
      const result = await response.json() as { success?: boolean; message?: string }

      if (!response.ok) {
        throw new Error(result.message || 'We couldn’t send your enquiry. Please try again or email us directly.')
      }
      if (result.success !== true) {
        throw new Error(result.message || 'We couldn’t send your enquiry. Please try again or email us directly.')
      }

      form.reset()
      setSubmissionState('success')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again or email us directly.')
      setSubmissionState('error')
    } finally {
      submissionInProgress.current = false
    }
  }

  return (
    <>
      <section className="page-hero page-hero--contact">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container page-hero-content"><span className="eyebrow"><span className="eyebrow-dot" />LET’S TALK</span><h1 className="type-hero-heading">Tell us what<br />you’re <span>thinking.</span></h1><p className="type-body">A new idea, a tricky challenge, or just a question. We’d love to hear from you.</p></div>
      </section>
      <section className="contact-section section-pad">
        <div className="container contact-layout">
          <motion.aside className="contact-aside" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <span className="eyebrow"><span className="eyebrow-dot" />START A CONVERSATION</span>
            <h2 className="type-section-heading">Good things begin with <span>hello.</span></h2>
            <p className="type-body">Share a little about what you have in mind. We’ll get back to you to talk through the next step.</p>
            <div className="contact-details">
              <a href="mailto:hello@berghdigitalsolutions.co.za"><span><Mail size={18} /></span><div><small>EMAIL</small>hello@berghdigitalsolutions.co.za</div><ArrowUpRight size={16} /></a>
              <div><span><MapPin size={18} /></span><div><small>BASED IN</small>South Africa · Working everywhere</div></div>
            </div>
            <p className="contact-aside-note">No pressure. No jargon. Just a thoughtful first conversation.</p>
          </motion.aside>
          <motion.form className="contact-form card-featured" onSubmit={handleSubmit} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <div className="form-heading"><span>YOUR PROJECT</span><span>ALL FIELDS MARKED * ARE REQUIRED</span></div>
            <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" autoComplete="off" className="honeypot" />
            <div className="form-grid">
              <label className="form-field"><span>Full name <b>*</b></span><input name="name" type="text" placeholder="Your name" autoComplete="name" required maxLength={120} /></label>
              <label className="form-field"><span>Email address <b>*</b></span><input name="email" type="email" placeholder="you@company.com" autoComplete="email" required maxLength={254} /></label>
              <label className="form-field"><span>Phone</span><input name="phone" type="tel" placeholder="+27 00 000 0000" autoComplete="tel" maxLength={40} /></label>
              <label className="form-field"><span>Company</span><input name="company" type="text" placeholder="Your business" autoComplete="organization" maxLength={160} /></label>
              <label className="form-field"><span>Service required <b>*</b></span><select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>
              <label className="form-field"><span>Estimated budget <b>*</b></span><select name="budget" defaultValue="" required><option value="" disabled>Select a range</option>{budgetOptions.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>
              <label className="form-field form-field--full"><span>Tell us about your project <b>*</b></span><textarea name="project" placeholder="What are you looking to create or improve?" rows={5} required minLength={10} maxLength={4000} /></label>
            </div>
            <p className="form-privacy">By submitting, you agree that we may use these details to respond to your enquiry.</p>
            {submissionState === 'success' && <p className="form-message form-message--success" role="status" aria-live="polite"><CheckCircle2 size={18} /> Thanks for reaching out. Your enquiry has been sent.</p>}
            {submissionState === 'error' && <p className="form-message form-message--error" role="alert">{errorMessage}</p>}
            <button className="button button--primary form-submit" type="submit" disabled={submissionState === 'loading'} aria-busy={submissionState === 'loading'} aria-live="polite">
              {submissionState === 'loading' ? <><LoaderCircle size={17} className="form-spinner" /> Sending your enquiry…</> : <>Send your enquiry <ArrowUpRight size={17} /></>}
            </button>
          </motion.form>
        </div>
      </section>
      <div className="container"><CTA /></div>
    </>
  )
}
