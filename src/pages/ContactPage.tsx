import { useEffect, useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { Reveal } from '../components/motion';

const address = '#58, 1st Cross, K K Road, Behind Metro Station, Maheswari Nagar, T. Dasarahalli, Bangalore - 560057';
const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('Enerquest Solutions Pvt Ltd, ' + address)}`;
const calendly = 'https://calendly.com/stormedak/30min';

const details: { icon: string; label: string; lines: [string, string][] }[] = [
  { icon: 'fas fa-phone', label: 'Call us', lines: [['+91 90367 27331', 'tel:+919036727331'], ['+91 94491 66611', 'tel:+919449166611']] },
  {
    icon: 'fas fa-envelope',
    label: 'Email us',
    lines: [
      ['info@enerquest.in', 'mailto:info@enerquest.in'],
      ['venkatesh@enerquest.in', 'mailto:venkatesh@enerquest.in'],
      ['ganesh.mv@enerquest.in', 'mailto:ganesh.mv@enerquest.in'],
    ],
  },
  { icon: 'fas fa-map-marker-alt', label: 'Visit us', lines: [[address, directions]] },
];

const inquiryTypes = ['Project quote', 'LT panels', 'Service / support', 'General inquiry'];

const steps = [
  ['You send the details', 'Tell us the site, the load and what you need done.'],
  ['We review and call back', 'We typically reply within 24 hours.'],
  ['You get next steps', 'A site visit or a discussion to scope the quote.'],
];

// name, label, type, autocomplete, placeholder, required
const fields: [string, string, string, string, string, boolean][] = [
  ['name', 'Full name', 'text', 'name', 'Your name', true],
  ['company', 'Company', 'text', 'organization', 'Company name', true],
  ['email', 'Email', 'email', 'email', 'you@company.com', true],
  ['phone', 'Phone number', 'tel', 'tel', '+91 98765 43210', true],
  ['projectLocation', 'Project location', 'text', 'off', 'City, state', false],
  ['callbackTimes', 'Preferred callback time', 'text', 'off', 'e.g. weekday mornings', false],
];

const input =
  'mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-ink placeholder:text-slate-400 transition focus:border-accent focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/10';
const label = 'block text-sm font-semibold text-ink';
const errorStyle = 'mt-1 block text-sm text-red-600';

function ContactForm() {
  const [state, handleSubmit] = useForm('xandbjrk');

  if (state.succeeded)
    return (
      <div role="status" className="py-20 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700">
          <i className="fas fa-check" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-extrabold text-ink">Thank you!</h2>
        <p className="mt-2 text-slate-600">Your message has been sent. We'll get back to you soon.</p>
      </div>
    );

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h2 className="font-display text-2xl font-extrabold text-ink md:text-3xl">Send us a message</h2>
      {/* Honeypot for spam */}
      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

      <fieldset>
        <legend className={label}>What is it about? *</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {inquiryTypes.map((type, i) => (
            <label key={type} className="cursor-pointer">
              <input type="radio" name="inquiryType" value={type} defaultChecked={i === 0} className="peer sr-only" />
              <span className="block rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-accent peer-checked:border-accent peer-checked:bg-accent peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-accent/30">
                {type}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map(([name, text, type, autoComplete, placeholder, required]) => (
          <div key={name}>
            <label htmlFor={name} className={label}>
              {text} {required && '*'}
            </label>
            <input id={name} name={name} type={type} autoComplete={autoComplete} placeholder={placeholder} required={required} className={input} />
            <ValidationError prefix={text} field={name} errors={state.errors} className={errorStyle} />
          </div>
        ))}
      </div>

      <div>
        <label htmlFor="message" className={label}>
          Message *
        </label>
        <textarea id="message" name="message" rows={4} required placeholder="Tell us about your project..." className={`${input} resize-y`} />
        <ValidationError prefix="Message" field="message" errors={state.errors} className={errorStyle} />
      </div>

      <ValidationError errors={state.errors} role="alert" className={errorStyle} />
      <button type="submit" disabled={state.submitting} className="btn-accent w-full justify-center !rounded-full !py-4 disabled:opacity-60">
        <i className="fas fa-paper-plane" aria-hidden="true" />
        {state.submitting ? 'Sending...' : 'Send message'}
      </button>
    </form>
  );
}

export default function ContactPage() {
  const [scheduling, setScheduling] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us - Enerquest Solutions';
  }, []);

  return (
    <div className="bg-slate-50">
      <header className="hero-grid-bg bg-ink pb-40 pt-32 text-white md:pt-40">
        <div className="wrap">
          <p className="eyebrow text-orange-300">Contact us</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight md:text-6xl">
            Let's power your <span className="text-gradient-current">next project.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">
            Send us a message, call us, or book a 30-minute consultation.
          </p>
        </div>
      </header>

      {/* Solid from the first frame: a fade would let the header edge show through the card. */}
      <div className="wrap rise-in relative -mt-28">
        <div className="grid overflow-hidden rounded-3xl bg-white shadow-2xl shadow-ink/15 lg:grid-cols-5">
          <div className="p-6 sm:p-8 md:p-12 lg:col-span-3">
            <ContactForm />
          </div>

          <aside className="hero-grid-bg bg-ink p-6 text-white sm:p-8 md:p-12 lg:col-span-2">
            <h2 className="font-display text-2xl font-extrabold">Reach us directly</h2>
            <ul className="mt-8 space-y-7">
              {details.map((d) => (
                <li key={d.label} className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-orange-400">
                    <i className={d.icon} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="eyebrow text-slate-400">{d.label}</h3>
                    {d.lines.map(([text, href]) => (
                      <a
                        key={text}
                        href={href}
                        {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                        className="mt-1 block break-words font-semibold hover:text-orange-300"
                      >
                        {text}
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="eyebrow mt-12 border-t border-white/10 pt-8 text-orange-300">What happens next</h3>
            <ol className="mt-6 space-y-6">
              {steps.map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-orange-300/60 text-sm font-bold text-orange-300">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-slate-300">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>

      <section className="py-16 md:py-24">
        <Reveal className="wrap text-center">
          <p className="eyebrow text-accent">Schedule a call</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-ink md:text-5xl">Let's talk about your project</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            Pick a time for a 30-minute consultation. Available Monday to Friday, 9:00 AM to 6:00 PM IST.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button onClick={() => setScheduling(!scheduling)} aria-expanded={scheduling} className="btn-accent !rounded-full !px-8 !py-4">
              <i className="fas fa-calendar-alt" aria-hidden="true" /> {scheduling ? 'Hide calendar' : 'Choose a time'}
            </button>
            <a href={calendly} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-accent">
              Open in a new tab <span aria-hidden="true">↗</span>
            </a>
          </div>
          {/* Loaded only on request, so Calendly is not contacted on page view. */}
          {scheduling && (
            <iframe src={calendly} title="Book a consultation" className="mt-10 h-[700px] w-full rounded-3xl border border-slate-200 bg-white shadow-xl" />
          )}
        </Reveal>
      </section>
    </div>
  );
}
