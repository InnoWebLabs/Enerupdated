import { Link } from 'react-router-dom';
import logo from '../public/images/enerquestlogo.png';
import brochure from '../public/Enerquest_brouchure_2027.pdf';

const links = ['About', 'Services', 'Projects', 'Certifications', 'Gallery', 'Contact'];
const services = [
  ['electrification', 'Electrification'],
  ['panels', 'Low Voltage Switchgear and Automation Panel'],
  ['building', 'Building Management System'],
  ['automation', 'PLC & Automation'],
];
const socials = [
  { label: 'YouTube', icon: 'fab fa-youtube', href: 'https://www.youtube.com/@enerquestsolutions8096' },
  { label: 'LinkedIn', icon: 'fab fa-linkedin-in', href: 'https://www.linkedin.com/company/enerquest-soultions-pvt-ltd/' },
  { label: 'Email', icon: 'fas fa-envelope', href: 'mailto:info@enerquest.in' },
];
const address = '#58, 1st Cross, K K Road, Behind Metro Station, Maheswari Nagar, T. Dasarahalli, Bangalore - 560057';
const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('Enerquest Solutions Pvt Ltd, ' + address)}`;
const contacts = [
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
  { icon: 'fas fa-map-marker-alt', label: 'Visit us', lines: [['T. Dasarahalli, Bengaluru', directions]] },
];

const heading = 'eyebrow mb-5 flex items-center gap-3 text-orange-300 before:h-0.5 before:w-6 before:bg-accent';
const linkStyle = 'group inline-flex items-center text-slate-300 transition-colors hover:text-white';
const arrow = 'fas fa-arrow-right mr-0 w-0 overflow-hidden text-xs text-orange-300 opacity-0 transition-all group-hover:mr-2 group-hover:w-3 group-hover:opacity-100';

export default function Footer() {
  return (
    <footer className="hero-grid-bg relative overflow-hidden bg-ink text-white">
      {/* Current running along the top edge. */}
      <div aria-hidden="true" className="footer-current h-0.5" />

      <ul className="wrap grid gap-4 pt-14 md:grid-cols-3">
        {contacts.map((c) => (
          <li key={c.label} className="glow-card group flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-1 hover:border-orange-400">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-orange-400 text-lg shadow-lg shadow-orange-900/40 transition-transform group-hover:rotate-6">
              <i className={c.icon} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="eyebrow text-slate-400">{c.label}</p>
              {c.lines.map(([text, href]) => (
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

      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-12 lg:gap-8">
        <div className="col-span-2 lg:col-span-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="" className="h-12 w-12 rounded-xl bg-white object-contain p-1" />
            <span className="font-display text-xl font-extrabold">Enerquest Solutions</span>
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed text-slate-300">
            Supergrade Licensed Engineering, Procurement & Construction Contractor based in Bengaluru.
          </p>
          <a href={brochure} download="Enerquest_Brochure_2027.pdf" className="btn-accent mt-6 !rounded-full !px-6 !py-3 text-sm">
            <i className="fas fa-download" aria-hidden="true" /> Download Brochure
          </a>
          <div className="mt-6 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="glow-card flex h-11 w-11 items-center justify-center rounded-full transition hover:-translate-y-1 hover:!bg-accent"
              >
                <i className={s.icon} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className={heading}>Company</h2>
          <ul className="space-y-3">
            {links.map((l) => (
              <li key={l}>
                <Link to={`/${l.toLowerCase()}`} className={linkStyle}>
                  <i className={arrow} aria-hidden="true" />
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h2 className={heading}>Services</h2>
          <ul className="space-y-3">
            {services.map(([id, name]) => (
              <li key={id}>
                <Link to={`/services#${id}`} className={linkStyle}>
                  <i className={arrow} aria-hidden="true" />
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-4">
          <h2 className={heading}>Find us</h2>
          <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d4241.143839841792!2d77.5093653!3d13.0438388!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d006a173b81%3A0x868b59efe060d698!2sENERQUEST%20SOLUTIONS%20PVT%20LTD!5e1!3m2!1sen!2sin!4v1758528313461!5m2!1sen!2sin"
              title="Enerquest Solutions location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-48 w-full"
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">{address}</p>
          <a href={directions} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-orange-300 hover:underline">
            Get directions <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        {/* Extra bottom/right room keeps the chat button off the text. */}
        <div className="wrap flex flex-col gap-2 pb-24 pt-6 text-sm text-slate-400 sm:flex-row sm:justify-between sm:pb-6 sm:pr-24">
          <p>&copy; {new Date().getFullYear()} Enerquest Solutions Pvt Ltd. All rights reserved.</p>
          <p>ISO 9001:2015 Certified · Government Licensed</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="self-start font-semibold text-white hover:text-orange-300">
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
