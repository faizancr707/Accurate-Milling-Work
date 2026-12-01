import { Link } from 'react-router-dom';
import { Cog, MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../data/workshopData';

export function Footer() {
  return (
    <footer className="border-t border-azure-800 bg-azure-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500 text-azure-950">
              <Cog className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-white">Accurate Milling Works</h2>
              <p className="text-xs text-orange-300">Conventional Manual Machining</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Delivering precision manual milling, center lathe work, boring, drilling, turning, threading,
            and custom industrial component manufacturing with strict dimensional accuracy.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-orange-300">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/" className="hover:text-orange-400">Home &amp; Company Profile</Link></li>
            <li><Link to="/services" className="hover:text-orange-400">Machining Services</Link></li>
            <li><Link to="/machinery" className="hover:text-orange-400">Machinery Gallery</Link></li>
            <li><Link to="/projects" className="hover:text-orange-400">Completed Projects</Link></li>
            <li><Link to="/quote" className="hover:text-orange-400">Request a Quotation</Link></li>
            <li><Link to="/admin" className="hover:text-orange-400">Admin Portal</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-orange-300">
            Core Capabilities
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>Vertical &amp; Horizontal Milling</li>
            <li>Heavy-Duty Center Lathe Turning</li>
            <li>Precision Line Boring &amp; Reaming</li>
            <li>Radial Drilling &amp; PCD Patterns</li>
            <li>Metric &amp; Imperial Threading</li>
            <li>Custom Breakdown Spare Parts</li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-orange-300">
            Workshop Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
              <span>Plot J-42, MIDC Industrial Estate, Bhosari, Pune 411026, Maharashtra</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
              <a href="tel:+919876543210" className="hover:text-orange-400">+91 98765 43210</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
              <a href="mailto:info@accuratemilling.com" className="hover:text-orange-400">info@accuratemilling.com</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
              <span>Mon – Sat: 8:30 AM – 7:30 PM</span>
            </li>
          </ul>
          <a
            href={buildWhatsAppLink('Hello Accurate Milling Works, I would like to request a quote.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-azure-950 transition hover:bg-orange-400"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>

      <div className="border-t border-azure-900 bg-azure-950/90 py-4 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} Accurate Milling Works. All rights reserved.
      </div>
    </footer>
  );
}
