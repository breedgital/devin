import { useState } from "react";
import { MapPin, Mail, Phone, MessageCircle, Send, Clock } from "lucide-react";

const MONTSERRAT = "'Montserrat', sans-serif";
const INTER = "'Inter', sans-serif";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", projectType: "", message: "" });
      setIsSubmitted(false);
    }, 4000);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const inputClass = "w-full px-4 py-3 rounded-xl text-[#0B1437] text-sm outline-none transition-all border focus:border-[#FF5C35]";
  const inputStyle = { fontFamily: INTER, borderColor: "rgba(11,20,55,0.15)", background: "#F7F9FC" };

  return (
    <div style={{ fontFamily: INTER }}>
      {/* Hero */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: "#fff4e9" }}
      >
        <div className="absolute inset-0 opacity-[0.2]" style={{ backgroundImage: "linear-gradient(#080D2A 1px,transparent 1px),linear-gradient(90deg,#080D2A 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#080D2A]/10 bg-white/65 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#FF5C35]" />
            <span className="text-[#6B7A9A] text-xs font-medium tracking-wider uppercase">Contactez-nous</span>
          </div>
          <h1 className="text-5xl font-black text-[#080D2A] mb-5" style={{ fontFamily: MONTSERRAT }}>Parlons de votre projet</h1>
          <p className="text-[#3A4563] text-lg max-w-2xl mx-auto">
            Prêt à démarrer ? Notre équipe vous répond sous 24 heures.
          </p>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="py-12 bg-white border-b" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: MapPin, title: "Adresse", value: "Alger, Algérie", color: "#FF5C35" },
              { icon: Mail, title: "Email", value: "contact@breedgital.com", color: "#4FC3F7" },
              { icon: Phone, title: "Téléphone", value: "+213 XXX XXX XXX", color: "#9B59B6" },
            ].map((info, i) => (
              <div key={i} className="flex items-center gap-4 p-5 rounded-2xl" style={{ background: "#F7F9FC" }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${info.color}18` }}>
                  <info.icon size={20} style={{ color: info.color }} />
                </div>
                <div>
                  <div className="text-xs text-[#6B7A9A] mb-0.5">{info.title}</div>
                  <div className="font-semibold text-[#0B1437] text-sm">{info.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form — 3 cols */}
            <div className="lg:col-span-3">
              <h2 className="text-3xl font-black text-[#0B1437] mb-2" style={{ fontFamily: MONTSERRAT }}>
                Envoyez-nous un message
              </h2>
              <p className="text-[#6B7A9A] mb-8">Remplissez le formulaire et nous vous répondrons sous 24 à 48 heures.</p>

              {isSubmitted ? (
                <div className="text-center py-16 px-8 rounded-2xl" style={{ background: "#F7F9FC" }}>
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: "linear-gradient(135deg, #2ECC71, #27AE60)" }}>
                    <Send size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-black text-[#0B1437] mb-2" style={{ fontFamily: MONTSERRAT }}>Message envoyé !</h3>
                  <p className="text-[#6B7A9A]">Merci pour votre message. Nous vous répondrons sous 24–48h.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-[#0B1437] mb-2">Nom complet *</label>
                      <input
                        className={inputClass}
                        style={inputStyle}
                        placeholder="Votre nom"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#0B1437] mb-2">Email *</label>
                      <input
                        type="email"
                        className={inputClass}
                        style={inputStyle}
                        placeholder="votre.email@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-[#0B1437] mb-2">Téléphone</label>
                      <input
                        type="tel"
                        className={inputClass}
                        style={inputStyle}
                        placeholder="+213 XXX XXX XXX"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#0B1437] mb-2">Type de projet *</label>
                      <select
                        className={inputClass}
                        style={{ ...inputStyle, appearance: "none" }}
                        value={formData.projectType}
                        onChange={(e) => handleChange("projectType", e.target.value)}
                        required
                      >
                        <option value="">Sélectionnez un type</option>
                        <option value="web">Développement Web</option>
                        <option value="mobile">Développement Mobile</option>
                        <option value="data">Data & IA</option>
                        <option value="dataviz">Dataviz</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#0B1437] mb-2">Message *</label>
                    <textarea
                      className={inputClass}
                      style={{ ...inputStyle, resize: "none" }}
                      placeholder="Décrivez votre projet, vos objectifs et vos contraintes..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 text-sm font-bold text-white rounded-xl transition-all hover:brightness-110 hover:shadow-lg"
                    style={{ background: "linear-gradient(135deg, #FF5C35, #FF8C00)", fontFamily: INTER }}
                  >
                    Envoyer le message <Send size={16} />
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar — 2 cols */}
            <div className="lg:col-span-2 space-y-5">
              {/* WhatsApp */}
              <div className="p-7 rounded-2xl" style={{ background: "linear-gradient(135deg, #0B3D1E, #1A6B35)" }}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-[#25D366] rounded-xl flex items-center justify-center">
                    <MessageCircle size={28} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg" style={{ fontFamily: MONTSERRAT }}>WhatsApp</h3>
                    <p className="text-white/60 text-sm">Réponse rapide garantie</p>
                  </div>
                </div>
                <p className="text-white/70 text-sm mb-5 leading-relaxed">
                  Pour une réponse immédiate, contactez-nous directement sur WhatsApp. Notre équipe est disponible 6j/7.
                </p>
                <button
                  className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold text-white rounded-xl hover:brightness-110 transition-all"
                  style={{ background: "#25D366", fontFamily: INTER }}
                  onClick={() => window.open("https://wa.me/213XXXXXXXXX", "_blank")}
                >
                  <MessageCircle size={18} />
                  Ouvrir WhatsApp
                </button>
              </div>

              {/* Horaires */}
              <div className="p-7 rounded-2xl border" style={{ borderColor: "rgba(11,20,55,0.1)", background: "#F7F9FC" }}>
                <div className="flex items-center gap-3 mb-5">
                  <Clock size={20} style={{ color: "#FF5C35" }} />
                  <h3 className="font-bold text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>Horaires d'ouverture</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { days: "Dimanche – Jeudi", hours: "09:00 – 18:00", open: true },
                    { days: "Vendredi", hours: "Fermé", open: false },
                    { days: "Samedi", hours: "Fermé", open: false },
                  ].map((h, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <span className="text-[#6B7A9A] text-sm">{h.days}</span>
                      <span
                        className="text-sm font-semibold"
                        style={{ color: h.open ? "#2ECC71" : "#6B7A9A" }}
                      >
                        {h.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Délai de réponse */}
              <div
                className="p-7 rounded-2xl"
                style={{ background: "linear-gradient(135deg, #080D2A, #1A0040)" }}
              >
                <div className="text-4xl mb-3">⚡</div>
                <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: MONTSERRAT }}>Réponse rapide</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Nous nous engageons à répondre à toutes les demandes sous <strong className="text-white">24 à 48 heures</strong> ouvrables.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
