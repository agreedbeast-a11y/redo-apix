import Link from "next/link";
import { Instagram, Facebook, Linkedin, Twitter, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-cream-100">
      <div className="container-px container py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              {/* Logo placeholder */}
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-clay-400 text-cream-50 font-display text-sm font-semibold">
                RA
              </div>
              <span className="font-display text-lg font-medium text-ink-900">RedoApix</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">
              Helping Indian small businesses build a premium digital presence — one page, one QR code at a time.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[Instagram, Facebook, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-100 text-ink-500 transition-colors hover:border-clay-300 hover:text-clay-500"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-medium text-ink-900">Quick Links</h4>
            <ul className="mt-4 space-y-3 text-sm text-ink-500">
              <li><Link href="/" className="hover:text-clay-500">Home</Link></li>
              <li><Link href="/directory" className="hover:text-clay-500">Directory</Link></li>
              <li><Link href="/about" className="hover:text-clay-500">About Us</Link></li>
              <li><Link href="/book-a-meeting" className="hover:text-clay-500">Book a Meeting</Link></li>
              <li><Link href="/contact" className="hover:text-clay-500">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display text-sm font-medium text-ink-900">Legal</h4>
            <ul className="mt-4 space-y-3 text-sm text-ink-500">
              <li><Link href="/privacy-policy" className="hover:text-clay-500">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-clay-500">Terms &amp; Conditions</Link></li>
            </ul>
            <div className="mt-5 space-y-1 text-sm text-ink-500">
              <p>GST No: [ 09HAXPS8028G1ZP]</p>
              <p>Reg. Entity: [REDO APIX]</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-medium text-ink-900">Get in Touch</h4>
            <ul className="mt-4 space-y-3 text-sm text-ink-500">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-clay-400" />
                <span>+91 [93684 17875]</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-clay-400" />
                <span>redoapix@gmail.com</span>
              </li>
              <li className="pt-1 leading-relaxed">
                [Modinagar],<br />
                [Ghaziabad, UP] — [201204], India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink-100 pt-6 text-xs text-ink-400 sm:flex-row">
          <p>© {new Date().getFullYear()} RedoApix. All rights reserved.</p>
          <p>Made with care for Indian businesses.</p>
        </div>
      </div>
    </footer>
  );
}
