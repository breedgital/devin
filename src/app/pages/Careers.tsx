import { useState } from "react";
import { Rocket, Users, Award, Coffee, CheckCircle2, Send, Upload } from "lucide-react";

const MONTSERRAT = "'Montserrat', sans-serif";
const INTER = "'Inter', sans-serif";

const inputClass = "w-full px-4 py-3 rounded-xl text-sm outline-none border focus:border-[#FF5C35] transition-all";
const inputStyle = { fontFamily: INTER, borderColor: "rgba(11,20,55,0.15)", background: "#F7F9FC", color: "#0B1437" };

export default function Careers() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    applicationType: "",
    domain: "",
    experienceLevel: "",
    motivation: "",
    message: "",
    cv: null as File | null,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ fullName: "", email: "", phone: "", applicationType: "", domain: "", experienceLevel: "", motivation: "", message: "", cv: null });
      setIsSubmitted(false);
    }, 4000);
  };

  const handleChange = (field: string, value: string) => setFormData((p) => ({ ...p, [field]: value }));
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => setFormData((p) => ({ ...p, cv: e.target.files?.[0] || null }));

  const benefits = [
    { icon: Rocket, title: "Projets innovants", description: "Travaillez sur des projets tech à la pointe", color: "#FF5C35" },
    { icon: Users, title: "Équipe dynamique", description: "Rejoignez une équipe passionnée et soudée", color: "#4FC3F7" },
    { icon: Award, title: "Évolution rapide", description: "Développez vos compétences avec nous", color: "#9B59B6" },
    { icon: Coffee, title: "Bonne ambiance", description: "Cadre de travail moderne et agréable", color: "#2ECC71" },
  ];

  const opportunities = [
    {
      type: "Stage", emoji: "🎓",
      domains: ["Développement Web", "Data Science", "Mobile"],
      description: "Stages de 3 à 6 mois pour étudiants motivés",
      color: "#4FC3F7",
    },
    {
      type: "Emploi", emoji: "💼",
      domains: ["Full Stack Developer", "Data Engineer", "UI/UX Designer"],
      description: "Postes permanents pour professionnels expérimentés",
      color: "#9B59B6",
    },
    {
      type: "Spontanée", emoji: "🚀",
      domains: ["Tous domaines"],
      description: "Votre profil nous intéresse ? Envoyez-nous votre CV",
      color: "#FF5C35",
    },
  ];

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
            <span className="w-2 h-2 rounded-full bg-[#2ECC71] animate-pulse" />
            <span className="text-[#6B7A9A] text-xs font-medium tracking-wider uppercase">On recrute !</span>
          </div>
          <h1 className="text-5xl font-black text-[#080D2A] mb-5" style={{ fontFamily: MONTSERRAT }}>Rejoignez BREEDGITAL</h1>
          <p className="text-[#3A4563] text-lg max-w-2xl mx-auto">
            Travaillez sur des projets innovants en IT, Data et Intelligence Artificielle. Construisons l'avenir digital ensemble.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center gap-3 mb-4 justify-center">
              <div className="w-8 h-[2px] bg-[#FF5C35]" />
              <span className="text-[#FF5C35] text-xs font-semibold tracking-[0.2em] uppercase">Pourquoi nous rejoindre ?</span>
              <div className="w-8 h-[2px] bg-[#FF5C35]" />
            </div>
            <h2 className="text-4xl font-black text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>Ce qui nous distingue</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((b, i) => (
              <div key={i} className="p-8 rounded-2xl text-center border transition-all hover:shadow-lg" style={{ borderColor: "rgba(11,20,55,0.07)" }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: `${b.color}18` }}>
                  <b.icon size={28} style={{ color: b.color }} />
                </div>
                <h3 className="font-bold text-[#0B1437] text-lg mb-2" style={{ fontFamily: MONTSERRAT }}>{b.title}</h3>
                <p className="text-[#6B7A9A] text-sm">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="py-20" style={{ background: "#F7F9FC" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center gap-3 mb-4 justify-center">
              <div className="w-8 h-[2px] bg-[#FF5C35]" />
              <span className="text-[#FF5C35] text-xs font-semibold tracking-[0.2em] uppercase">Opportunités</span>
              <div className="w-8 h-[2px] bg-[#FF5C35]" />
            </div>
            <h2 className="text-4xl font-black text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>Types de candidatures</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {opportunities.map((opp, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl border transition-all hover:shadow-xl"
                style={{ borderColor: "rgba(11,20,55,0.07)" }}
              >
                <div className="text-4xl mb-4">{opp.emoji}</div>
                <h3 className="text-2xl font-black text-[#0B1437] mb-2" style={{ fontFamily: MONTSERRAT }}>{opp.type}</h3>
                <p className="text-[#6B7A9A] text-sm mb-5">{opp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {opp.domains.map((d, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ background: `${opp.color}18`, color: opp.color }}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application form */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center gap-3 mb-4 justify-center">
              <div className="w-8 h-[2px] bg-[#FF5C35]" />
              <span className="text-[#FF5C35] text-xs font-semibold tracking-[0.2em] uppercase">Postulez</span>
              <div className="w-8 h-[2px] bg-[#FF5C35]" />
            </div>
            <h2 className="text-4xl font-black text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>Formulaire de candidature</h2>
            <p className="text-[#6B7A9A] mt-3">Tous les champs marqués * sont obligatoires</p>
          </div>

          <div className="bg-white rounded-2xl border p-8" style={{ borderColor: "rgba(11,20,55,0.1)" }}>
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: "linear-gradient(135deg, #2ECC71, #27AE60)" }}>
                  <CheckCircle2 size={36} className="text-white" />
                </div>
                <h3 className="text-2xl font-black text-[#0B1437] mb-2" style={{ fontFamily: MONTSERRAT }}>Candidature envoyée !</h3>
                <p className="text-[#6B7A9A]">Merci pour votre intérêt. Nous examinerons votre profil et vous contacterons sous 48h.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#0B1437] mb-2">Nom complet *</label>
                    <input className={inputClass} style={inputStyle} placeholder="Prénom Nom" value={formData.fullName} onChange={(e) => handleChange("fullName", e.target.value)} required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0B1437] mb-2">Email *</label>
                    <input type="email" className={inputClass} style={inputStyle} placeholder="votre@email.com" value={formData.email} onChange={(e) => handleChange("email", e.target.value)} required />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0B1437] mb-2">Téléphone *</label>
                  <input type="tel" className={inputClass} style={inputStyle} placeholder="+213 XXX XXX XXX" value={formData.phone} onChange={(e) => handleChange("phone", e.target.value)} required />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#0B1437] mb-2">Type de candidature *</label>
                    <select className={inputClass} style={{ ...inputStyle, appearance: "none" }} value={formData.applicationType} onChange={(e) => handleChange("applicationType", e.target.value)} required>
                      <option value="">Sélectionnez un type</option>
                      <option value="stage">Stage</option>
                      <option value="emploi">Emploi</option>
                      <option value="spontanee">Candidature spontanée</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0B1437] mb-2">Domaine *</label>
                    <select className={inputClass} style={{ ...inputStyle, appearance: "none" }} value={formData.domain} onChange={(e) => handleChange("domain", e.target.value)} required>
                      <option value="">Sélectionnez un domaine</option>
                      <option value="web">Développement Web</option>
                      <option value="data">Data / IA</option>
                      <option value="mobile">Développement Mobile</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0B1437] mb-2">Niveau d'expérience *</label>
                  <select className={inputClass} style={{ ...inputStyle, appearance: "none" }} value={formData.experienceLevel} onChange={(e) => handleChange("experienceLevel", e.target.value)} required>
                    <option value="">Sélectionnez votre niveau</option>
                    <option value="etudiant">Étudiant</option>
                    <option value="junior">Junior (0–2 ans)</option>
                    <option value="intermediate">Intermédiaire (2–5 ans)</option>
                    <option value="senior">Senior (5+ ans)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0B1437] mb-2">Pourquoi nous rejoindre ? *</label>
                  <textarea
                    className={inputClass}
                    style={{ ...inputStyle, resize: "none" }}
                    rows={4}
                    placeholder="Expliquez-nous ce qui vous motive à rejoindre BREEDGITAL..."
                    value={formData.motivation}
                    onChange={(e) => handleChange("motivation", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0B1437] mb-2">Message complémentaire</label>
                  <textarea
                    className={inputClass}
                    style={{ ...inputStyle, resize: "none" }}
                    rows={3}
                    placeholder="Informations supplémentaires..."
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                  />
                </div>

                {/* CV Upload */}
                <div>
                  <label className="block text-sm font-semibold text-[#0B1437] mb-2">CV (PDF) *</label>
                  <label
                    className="flex items-center gap-4 px-5 py-4 rounded-xl border-2 border-dashed cursor-pointer transition-all hover:border-[#FF5C35]"
                    style={{ borderColor: formData.cv ? "#2ECC71" : "rgba(11,20,55,0.15)", background: "#F7F9FC" }}
                  >
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: formData.cv ? "#2ECC7118" : "#EEF2FF" }}>
                      {formData.cv ? <CheckCircle2 size={20} style={{ color: "#2ECC71" }} /> : <Upload size={20} className="text-[#6B7A9A]" />}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-[#0B1437]">
                        {formData.cv ? formData.cv.name : "Déposer votre CV ici"}
                      </div>
                      <div className="text-xs text-[#6B7A9A]">Format PDF uniquement · Max 5 Mo</div>
                    </div>
                    <input type="file" accept=".pdf" className="hidden" onChange={handleFile} required />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 text-sm font-bold text-white rounded-xl transition-all hover:brightness-110 hover:shadow-lg mt-2"
                  style={{ background: "linear-gradient(135deg, #FF5C35, #FF8C00)", fontFamily: INTER }}
                >
                  Envoyer ma candidature <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
