import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { COMPANY, buildWhatsAppUrl } from '../data/siteData';

const SERVICE_OPTIONS = [
  { value: 'General Inquiry', label: 'General Inquiry' },
  { value: 'Building', label: 'Building & Extensions' },
  { value: 'Painting', label: 'Interior & Exterior Painting' },
  { value: 'Remodeling & Repairs', label: 'Remodeling & Repairs' },
  { value: 'Renovations', label: 'Commercial Renovations' }
];

interface FormStatus {
  type: 'success' | 'error';
  message: string;
  waSummary?: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('General Inquiry');
  const [area, setArea] = useState('');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus | null>(null);

  useEffect(() => {
    const requested = searchParams.get('service');
    if (!requested) return;
    const matched = SERVICE_OPTIONS.find(
      (opt) => opt.value.toLowerCase() === requested.toLowerCase()
    );
    if (matched) {
      setService(matched.value);
    }
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      service: service.trim() || 'General Inquiry',
      area: area.trim(),
      message: message.trim(),
      company_website: companyWebsite
    };

    if (payload.name.length < 2) {
      setStatus({ type: 'error', message: 'Please enter your full name.' });
      nameRef.current?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      emailRef.current?.focus();
      return;
    }
    if (payload.message.length < 10) {
      setStatus({
        type: 'error',
        message: 'Please share a brief description of your project (at least 10 characters).'
      });
      messageRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const waSummary =
        `Hi Rammutle Enterprise,\n` +
        `Name: ${payload.name}\n` +
        `Email: ${payload.email}\n` +
        `Service: ${payload.service}\n` +
        (payload.area ? `Area: ${payload.area}\n` : '') +
        (payload.phone ? `Phone: ${payload.phone}\n` : '') +
        `Details: ${payload.message}`;

      if (response.status === 404 || response.status === 405) {
        setStatus({
          type: 'success',
          message:
            'Your quote details are ready! Click the WhatsApp button below to send them straight to our team.',
          waSummary
        });
        return;
      }

      const data: { ok?: boolean; reference?: string; message?: string; error?: string } =
        await response.json();

      if (!response.ok) {
        setStatus({
          type: 'error',
          message:
            data.error || 'Could not send your request. Please try WhatsApp or call us.'
        });
        return;
      }

      const ref = data.reference ? ` (Ref: ${data.reference})` : '';
      const confirmedWaSummary =
        `Hi Rammutle Enterprise${ref},\n` +
        `Name: ${payload.name}\n` +
        `Service: ${payload.service}\n` +
        (payload.area ? `Area: ${payload.area}\n` : '') +
        (payload.phone ? `Phone: ${payload.phone}\n` : '') +
        `Details: ${payload.message}`;

      setStatus({
        type: 'success',
        message: `${data.message || 'Quote request received!'}${ref}`,
        waSummary: confirmedWaSummary
      });

      setName('');
      setPhone('');
      setEmail('');
      setService('General Inquiry');
      setArea('');
      setMessage('');
      setCompanyWebsite('');
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error sending your request. You can message us directly on WhatsApp below.',
        waSummary: `Hi Rammutle Enterprise, I need a quote for ${payload.service}: ${payload.message}`
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section className="page-header" aria-label="Contact overview">
        <div className="page-header-inner">
          <div>
            <span className="kicker">Request a Quote</span>
            <h1>
              Tell us what you&rsquo;re <span>building.</span>
            </h1>
          </div>
          <p>
            Share your project scope, location, and preferred timing. We respond with next steps or
            a site-visit slot within one business day.
          </p>
        </div>
      </section>

      <section
        className="band band--white"
        id="contact"
        aria-label="Quote request form and contact details"
      >
        <div className="shell">
          <div className="contact-layout">
            <div className="contact-form-panel">
              <h2>Project Inquiry Form</h2>
              <p className="contact-lead">
                All fields marked required help us prepare an accurate estimate before we call.
              </p>

              {status && (
                <div
                  id="formStatus"
                  className={`form-status form-status--${status.type}`}
                  role="status"
                  aria-live="polite"
                >
                  <p style={{ margin: 0, fontWeight: 600 }}>{status.message}</p>
                  {status.waSummary && (
                    <div className="form-status-actions">
                      <a
                        href={buildWhatsAppUrl(status.waSummary)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--whatsapp btn--sm"
                      >
                        <i className="fa-brands fa-whatsapp" aria-hidden="true" /> Send via
                        WhatsApp Too
                      </a>
                    </div>
                  )}
                </div>
              )}

              <form id="contactForm" onSubmit={handleSubmit} noValidate>
                <div className="form-hp" aria-hidden="true">
                  <label htmlFor="company_website">Website</label>
                  <input
                    type="text"
                    id="company_website"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      ref={nameRef}
                      type="text"
                      id="name"
                      name="name"
                      placeholder="e.g. Thabo Mokoena"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="e.g. 083 555 0199"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      ref={emailRef}
                      type="email"
                      id="email"
                      name="email"
                      placeholder="you@example.com"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Service Needed</label>
                    <select
                      id="service"
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="area">Suburb / Area</label>
                  <input
                    type="text"
                    id="area"
                    name="area"
                    placeholder="e.g. Vanderbijlpark, Vereeniging, Sasolburg, Johannesburg"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Project Details *</label>
                  <textarea
                    ref={messageRef}
                    id="message"
                    name="message"
                    placeholder="Briefly describe the work, approximate size, and ideal start window..."
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  id="submitBtn"
                  className="btn btn--primary btn--lg btn--full"
                  disabled={submitting}
                >
                  {submitting ? 'Sending Request...' : 'Send Quote Request'}
                </button>
                <p className="form-reassurance">
                  No obligation &middot; Written itemized scope &middot; Typical reply within 1
                  business day
                </p>
              </form>
            </div>

            <aside className="contact-info-panel" aria-label="Direct contact information">
              <h2>Direct Contact</h2>
              <p className="contact-lead">
                Prefer to speak right away or send site photos? Call or message us directly.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-row">
                  <h3>Phone &amp; WhatsApp</h3>
                  <p>
                    <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>
                  </p>
                </div>
                <div className="contact-info-row">
                  <h3>Business Hours</h3>
                  <p>
                    Monday &ndash; Friday: 09:00 &ndash; 17:00
                    <br />
                    Saturday site visits by appointment
                  </p>
                </div>
                <div className="contact-info-row">
                  <h3>Office Address</h3>
                  <p>
                    {COMPANY.addressLine1}
                    <br />
                    {COMPANY.addressLine2}
                  </p>
                </div>
                <div className="contact-info-row">
                  <h3>Service Area</h3>
                  <p>{COMPANY.serviceArea}</p>
                </div>
              </div>

              <div className="contact-actions">
                <a
                  href={buildWhatsAppUrl(
                    'Hi Rammutle Enterprise, I would like to request a quote.'
                  )}
                  className="btn btn--whatsapp btn--lg btn--full"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-brands fa-whatsapp" aria-hidden="true" /> Message on WhatsApp
                </a>
                <a href={COMPANY.phoneHref} className="btn btn--outline btn--lg btn--full">
                  <i className="fa-solid fa-phone" aria-hidden="true" /> Call {COMPANY.phoneDisplay}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
