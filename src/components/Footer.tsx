import { Link } from 'react-router-dom';
import logo from '../public/images/enerquestlogo.png';
import brochure from '../public/Enerquest_Solutions__Brochure.pdf';

const links = ['About', 'Services', 'Projects', 'Certifications', 'Gallery', 'Contact'];
const services = [
  ['electrification', 'Electrification'],
  ['panels', 'LT Panels'],
  ['building', 'Building Systems'],
  ['automation', 'PLC & Automation'],
];
const socials = [
  { label: 'YouTube', icon: 'fab fa-youtube', href: 'https://www.youtube.com/@enerquestsolutions8096' },
  { label: 'LinkedIn', icon: 'fab fa-linkedin-in', href: 'https://www.linkedin.com/company/enerquest-soultions-pvt-ltd/' },
  { label: 'Email', icon: 'fas fa-envelope', href: 'mailto:info@enerquest.in' },
];
const contacts = [
  { icon: 'fas fa-phone', text: '+91 90367 27331', href: 'tel:+919036727331' },
  { icon: 'fas fa-envelope', text: 'info@enerquest.in', href: 'mailto:info@enerquest.in' },
  { icon: 'fas fa-envelope', text: 'venkatesh@enerquest.in', href: 'mailto:venkatesh@enerquest.in' },
];

const heading = 'eyebrow mb-5 text-orange-300';
const linkStyle = 'inline-block text-slate-300 transition hover:translate-x-1 hover:text-white';

export default function Footer() {
  return (
    <footer className="hero-grid-bg relative overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent" />

      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="" className="h-12 w-12 rounded-xl bg-white object-contain p-1" />
            <span className="font-display text-xl font-extrabold">Enerquest Solutions</span>
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed text-slate-300">
            Government of Karnataka licensed Class 1 electrical contractor and engineering company, based in Bengaluru.
          </p>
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
          <a href={brochure} download="Enerquest_Solutions_Brochure.pdf" className="glow-card mt-6 inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-semibold transition hover:border-orange-400">
            <i className="fas fa-download text-orange-300" aria-hidden="true" /> Download Brochure
          </a>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className={heading}>Company</h2>
          <ul className="space-y-3">
            {links.map((l) => (
              <li key={l}><Link to={`/${l.toLowerCase()}`} className={linkStyle}>{l}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h2 className={heading}>Services</h2>
          <ul className="space-y-3">
            {services.map(([id, name]) => (
              <li key={id}><Link to={`/services#${id}`} className={linkStyle}>{name}</Link></li>
            ))}
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <h2 className={heading}>Get in touch</h2>
          <ul className="space-y-3">
            {contacts.map((c) => (
              <li key={c.text}>
                <a href={c.href} className="flex items-center gap-3 break-all text-slate-300 transition hover:text-white">
                  <i className={`${c.icon} w-4 text-orange-300`} aria-hidden="true" /> {c.text}
                </a>
              </li>
            ))}
            <li className="flex gap-3 text-sm leading-relaxed text-slate-300">
              <i className="fas fa-map-marker-alt mt-1 w-4 text-orange-300" aria-hidden="true" />
              #58, 1st Cross, K K Road, Behind Metro Station, Maheswari Nagar, T. Dasarahalli, Bangalore - 560057
            </li>
          </ul>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d4241.143839841792!2d77.5093653!3d13.0438388!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d006a173b81%3A0x868b59efe060d698!2sENERQUEST%20SOLUTIONS%20PVT%20LTD!5e1!3m2!1sen!2sin!4v1758528313461!5m2!1sen!2sin"
            title="Enerquest Solutions location"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="mt-5 h-44 w-full rounded-xl border border-white/10"
          />
        </div>
      </div>


      <div className="border-t border-white/10">
        {/* Extra bottom/right room keeps the chat button off the text. */}
        <div className="wrap flex flex-col gap-2 pb-24 pt-6 text-sm text-slate-400 sm:flex-row sm:justify-between sm:pb-6 sm:pr-24">
          <p>&copy; {new Date().getFullYear()} Enerquest Solutions Pvt Ltd. All rights reserved.</p>
          <p>ISO 9001:2015 Certified · Government Licensed</p>
        </div>
      </div>
    </footer>
  );
}
