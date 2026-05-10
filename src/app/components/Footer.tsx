import { Link } from "react-router";
import { MapPin, Mail, Phone, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "#63c3d1", fontFamily: "'Inter', sans-serif" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <span
              className="text-2xl font-black tracking-wide block mb-3 text-white"
              style={{
                fontFamily: "'Montserrat', sans-serif",
              }}
            >
              BREEDGITAL
            </span>
            <p className="text-white/80 text-sm leading-relaxed mb-5">
              Building bridges to the digital world. Expert en transformation digitale, Data & IA.
            </p>
            <div className="flex gap-3">
              {[Linkedin, Twitter, Facebook].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-lg bg-white/15 border border-white/30 flex items-center justify-center text-white/75 hover:text-white hover:bg-white/25 transition-all"
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Navigation</h4>
            <ul className="space-y-2.5">
              {[
                { to: "/", label: "Accueil" },
                { to: "/services", label: "Services" },
                { to: "/products", label: "Produits" },
                { to: "/about", label: "À propos" },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-white/78 text-sm hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Services</h4>
            <ul className="space-y-2.5">
              {["Développement Web", "Data & IA", "Dataviz", "Mobile"].map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-white/78 text-sm hover:text-white transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-white mt-0.5 flex-shrink-0" />
                <span className="text-white/78 text-sm">Alger, Algérie</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-white flex-shrink-0" />
                <a href="mailto:contact@breedgital.com" className="text-white/78 text-sm hover:text-white transition-colors">
                  contact@breedgital.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-white flex-shrink-0" />
                <span className="text-white/78 text-sm">+213 XXX XXX XXX</span>
              </li>
            </ul>
            <div className="mt-5">
              <Link to="/careers">
                <span className="text-sm text-white font-semibold hover:text-white/75 transition-colors">
                  → Nous rejoindre
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/25 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-4">
            <p className="text-white/70 text-sm">
              © {new Date().getFullYear()} BREEDGITAL. Tous droits réservés.
            </p>
            <Link to="/admin/login" className="text-white/30 text-xs hover:text-white/65 transition-colors">
              Admin
            </Link>
          </div>
          <p className="text-white/60 text-xs">
            Bureau d'études · Consulting IT · Alger
          </p>
        </div>
      </div>
    </footer>
  );
}
