import { Link } from "react-router";
import { Target, Eye, Zap, Users, Award, TrendingUp, ArrowRight, ChevronRight } from "lucide-react";

const MONTSERRAT = "'Montserrat', sans-serif";
const INTER = "'Inter', sans-serif";

function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{ background: "#fff4e9" }}
    >
      <div className="absolute inset-0 opacity-[0.2]" style={{ backgroundImage: "linear-gradient(#080D2A 1px,transparent 1px),linear-gradient(90deg,#080D2A 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#080D2A]/10 bg-white/65 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#FF5C35]" />
          <span className="text-[#6B7A9A] text-xs font-medium tracking-wider uppercase" style={{ fontFamily: INTER }}>BREEDGITAL</span>
        </div>
        <h1 className="text-5xl font-black text-[#080D2A] mb-5" style={{ fontFamily: MONTSERRAT }}>{title}</h1>
        <p className="text-[#3A4563] text-lg max-w-2xl mx-auto" style={{ fontFamily: INTER }}>{subtitle}</p>
      </div>
    </section>
  );
}

export default function About() {
  const values = [
    { icon: Zap, title: "Innovation", description: "Nous restons à la pointe des technologies pour offrir les meilleures solutions", color: "#FF5C35" },
    { icon: Users, title: "Collaboration", description: "Nous travaillons main dans la main avec nos clients pour garantir leur succès", color: "#4FC3F7" },
    { icon: Award, title: "Excellence", description: "Qualité et performance sont au cœur de chaque projet que nous livrons", color: "#9B59B6" },
    { icon: TrendingUp, title: "Croissance", description: "Nous accompagnons nos clients dans leur développement et leur transformation", color: "#2ECC71" },
  ];

  const expertise = [
    { name: "React / Next.js", cat: "Frontend" },
    { name: "Node.js / Python", cat: "Backend" },
    { name: "TensorFlow / PyTorch", cat: "IA & ML" },
    { name: "PostgreSQL / MongoDB", cat: "Bases de données" },
    { name: "AWS / Azure / GCP", cat: "Cloud" },
    { name: "Docker / Kubernetes", cat: "DevOps" },
  ];

  const whyChooseUs = [
    { title: "Expertise technique", description: "Une équipe de spécialistes passionnés par les technologies de pointe" },
    { title: "Approche sur mesure", description: "Chaque solution est conçue spécifiquement pour vos besoins uniques" },
    { title: "Accompagnement complet", description: "De la conception au déploiement et au-delà, nous sommes à vos côtés" },
    { title: "Résultats mesurables", description: "Nous nous concentrons sur l'impact business et le ROI de nos solutions" },
  ];

  const stats = [
    { value: "10+", label: "Projets réalisés" },
    { value: "100%", label: "Satisfaction client" },
    { value: "3", label: "Co-fondateurs experts" },
    { value: "4", label: "Domaines d'expertise" },
  ];

  return (
    <div style={{ fontFamily: INTER }}>
      <PageHero
        title="À propos de BREEDGITAL"
        subtitle="Experts en développement, Data et Intelligence Artificielle basés à Alger, Algérie."
      />

      {/* Histoire + stats */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-[#FF5C35]" />
                <span className="text-[#FF5C35] text-xs font-semibold tracking-[0.2em] uppercase">Notre histoire</span>
              </div>
              <h2 className="text-4xl font-black text-[#0B1437] mb-6 leading-tight" style={{ fontFamily: MONTSERRAT }}>
                Créer des ponts vers<br />le monde digital
              </h2>
              <p className="text-[#6B7A9A] leading-relaxed mb-5">
                BREEDGITAL est né de la volonté de trois experts algériens de créer un pont entre les entreprises locales et les opportunités offertes par le digital. Nous sommes un bureau d'études spécialisé en consulting IT, développement web & mobile, et solutions basées sur l'Intelligence Artificielle.
              </p>
              <p className="text-[#6B7A9A] leading-relaxed">
                Notre mission est d'accélérer la transformation numérique des entreprises et institutions algériennes en leur fournissant des solutions technologiques innovantes, performantes et adaptées à leurs réalités.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="p-8 rounded-2xl text-center"
                  style={{ background: "linear-gradient(135deg, #F7F9FC, #EEF2FF)" }}
                >
                  <div className="text-4xl font-black mb-2" style={{ fontFamily: MONTSERRAT, background: "linear-gradient(135deg, #FF5C35, #9B59B6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    {s.value}
                  </div>
                  <div className="text-[#6B7A9A] text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            <div className="p-8 rounded-2xl border-l-4" style={{ background: "#F7F9FC", borderLeftColor: "#FF5C35" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#FF5C35]/10 flex items-center justify-center">
                  <Target size={20} style={{ color: "#FF5C35" }} />
                </div>
                <h3 className="text-xl font-bold text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>Notre Mission</h3>
              </div>
              <p className="text-[#6B7A9A] leading-relaxed">
                Concevoir des solutions digitales intelligentes et sur mesure qui permettent à nos clients de gagner en efficacité, en visibilité et en compétitivité dans un monde de plus en plus digital.
              </p>
            </div>
            <div className="p-8 rounded-2xl border-l-4" style={{ background: "#F7F9FC", borderLeftColor: "#9B59B6" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#9B59B6]/10 flex items-center justify-center">
                  <Eye size={20} style={{ color: "#9B59B6" }} />
                </div>
                <h3 className="text-xl font-bold text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>Notre Vision</h3>
              </div>
              <p className="text-[#6B7A9A] leading-relaxed">
                Devenir le partenaire technologique de référence en Algérie pour les entreprises et institutions qui souhaitent réussir leur transformation digitale et exploiter pleinement le potentiel de l'IA.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-24" style={{ background: "#F7F9FC" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="flex items-center gap-3 mb-4 justify-center">
              <div className="w-8 h-[2px] bg-[#FF5C35]" />
              <span className="text-[#FF5C35] text-xs font-semibold tracking-[0.2em] uppercase">Nos valeurs</span>
              <div className="w-8 h-[2px] bg-[#FF5C35]" />
            </div>
            <h2 className="text-4xl font-black text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>Ce qui nous guide</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl text-center border transition-all hover:shadow-lg" style={{ borderColor: "rgba(11,20,55,0.07)" }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: `${v.color}18` }}>
                  <v.icon size={28} style={{ color: v.color }} />
                </div>
                <h3 className="text-lg font-bold text-[#0B1437] mb-3" style={{ fontFamily: MONTSERRAT }}>{v.title}</h3>
                <p className="text-[#6B7A9A] text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="flex items-center gap-3 mb-4 justify-center">
              <div className="w-8 h-[2px] bg-[#FF5C35]" />
              <span className="text-[#FF5C35] text-xs font-semibold tracking-[0.2em] uppercase">Stack technique</span>
              <div className="w-8 h-[2px] bg-[#FF5C35]" />
            </div>
            <h2 className="text-4xl font-black text-[#0B1437] mb-4" style={{ fontFamily: MONTSERRAT }}>Notre expertise</h2>
            <p className="text-[#6B7A9A] max-w-lg mx-auto">Nous maîtrisons un large éventail de technologies modernes pour répondre à tous vos besoins.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {expertise.map((tech, i) => (
              <div key={i} className="p-5 rounded-2xl border flex items-center gap-4 hover:shadow-md transition-all" style={{ borderColor: "rgba(11,20,55,0.07)" }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #EEF2FF, #F0F4FF)" }}>
                  <span className="text-lg">⚡</span>
                </div>
                <div>
                  <div className="font-bold text-[#0B1437] text-sm">{tech.name}</div>
                  <div className="text-[#6B7A9A] text-xs">{tech.cat}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi nous */}
      <section className="py-24" style={{ background: "#F7F9FC" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-[#FF5C35]" />
                <span className="text-[#FF5C35] text-xs font-semibold tracking-[0.2em] uppercase">Pourquoi nous ?</span>
              </div>
              <h2 className="text-4xl font-black text-[#0B1437] mb-10 leading-tight" style={{ fontFamily: MONTSERRAT }}>
                Ce qui fait la<br />différence BREEDGITAL
              </h2>
              <div className="space-y-6">
                {whyChooseUs.map((r, i) => (
                  <div key={i} className="flex items-start gap-5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-black text-sm"
                      style={{ background: "linear-gradient(135deg, #FF5C35, #FF8C00)", fontFamily: MONTSERRAT }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0B1437] mb-1" style={{ fontFamily: MONTSERRAT }}>{r.title}</h3>
                      <p className="text-[#6B7A9A] text-sm">{r.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=500&fit=crop&auto=format"
                alt="Équipe BREEDGITAL au travail"
                className="rounded-2xl w-full h-[450px] object-cover bg-[#EEF2FF]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #080D2A 0%, #1A0040 100%)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: MONTSERRAT }}>Travaillons ensemble</h2>
          <p className="text-white/60 mb-8">Vous avez un projet ? Discutons de la façon dont nous pouvons vous aider à le concrétiser.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <button className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white rounded-lg hover:brightness-110 transition-all" style={{ background: "linear-gradient(135deg, #FF5C35, #FF8C00)", fontFamily: INTER }}>
                Démarrer un projet <ArrowRight size={16} />
              </button>
            </Link>
            <Link to="/careers">
              <button className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white/80 border border-white/20 rounded-lg hover:bg-white/10 transition-all" style={{ fontFamily: INTER }}>
                Rejoindre l'équipe <ChevronRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
