import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import breedgitalLogo from "../../assets/breedgital-logo.svg";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Accueil" },
    { path: "/about", label: "À propos" },
    { path: "/services", label: "Services" },
    { path: "/products", label: "Produits" },
    { path: "/blog", label: "Blog" },
    { path: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#080D2A]/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 py-3">
          <Link to="/" className="flex items-center gap-2">
            <img src={breedgitalLogo} alt="BREEDGITAL" className="h-9 w-auto sm:h-10 lg:h-12" />
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  isActive(item.path)
                    ? "text-[#080D2A] bg-[#4FC3F7]/12"
                    : "text-[#3A4563] hover:text-[#080D2A] hover:bg-[#080D2A]/5"
                }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/careers">
                <button
                  className="px-5 py-2 text-sm font-semibold text-white border border-[#080D2A]/15 rounded-lg bg-[#f5b1ba] hover:bg-[#f5b1ba]/80 transition-all duration-200"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Rejoignez-nous
                </button>
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-[#080D2A] hover:bg-[#080D2A]/5 rounded-lg"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#080D2A]/10 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-2.5 text-sm rounded-md ${
                  isActive(item.path)
                    ? "text-[#080D2A] bg-[#4FC3F7]/12"
                    : "text-[#3A4563] hover:text-[#080D2A] hover:bg-[#080D2A]/5"
                }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              <Link to="/careers" onClick={() => setIsMenuOpen(false)}>
                  <button
                    className="w-full px-5 py-2.5 text-sm font-semibold text-white border border-[#080D2A]/15 rounded-lg bg-[#f5b1ba] hover:bg-[#f5b1ba]/80"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Rejoignez-nous
                  </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
