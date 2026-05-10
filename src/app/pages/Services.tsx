import { Link } from "react-router";
import { Code, Database, BarChart3, Smartphone, CheckCircle2, ArrowRight } from "lucide-react";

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

export default function Services() {
  const services = [
    {
      id: "web",
      icon: Code,
      title: "Développement Web",
      tagline: "Votre vitrine digitale, sur mesure",
      description: "Des sites web modernes, rapides et optimisés qui reflètent l'image de votre entreprise et génèrent des résultats concrets.",
      color: "#4FC3F7",
      offerings: [
        { name: "Site vitrine", description: "Présentez votre activité avec élégance" },
        { name: "Site institutionnel", description: "Communication officielle et professionnelle" },
        { name: "E-commerce", description: "Vendez en ligne avec une plateforme optimisée" },
        { name: "Refonte", description: "Modernisez votre présence digitale" },
      ],
      benefits: ["Design moderne et responsive", "Optimisation SEO", "Performance garantie", "Maintenance incluse"],
      img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop&auto=format",
    },
    {
      id: "data",
      icon: Database,
      title: "Data & Intelligence Artificielle",
      tagline: "Transformez vos données en avantage",
      description: "Exploitez tout le potentiel de vos données grâce à des solutions d'analyse avancée et d'intelligence artificielle sur mesure.",
      color: "#9B59B6",
      offerings: [
        { name: "Collecte de données", description: "Structuration et centralisation" },
        { name: "Analyse avancée", description: "Insights actionnables pour vos décisions" },
        { name: "Machine Learning", description: "Modèles prédictifs personnalisés" },
        { name: "Automatisation", description: "Gains de productivité mesurables" },
      ],
      benefits: ["Expertise Data Science", "Technologies de pointe", "ROI mesurable", "Accompagnement continu"],
      img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&h=400&fit=crop&auto=format",
    },
    {
      id: "dataviz",
      icon: BarChart3,
      title: "Visualisation de Données",
      tagline: "Des données en décisions claires",
      description: "Des dashboards interactifs et des visualisations percutantes qui rendent vos données accessibles et actionnables.",
      color: "#FF5C35",
      offerings: [
        { name: "Dashboards", description: "Tableaux de bord interactifs et temps réel" },
        { name: "Visualisation interactive", description: "Exploration intuitive de vos données" },
        { name: "Reporting automatisé", description: "Rapports personnalisés et planifiés" },
        { name: "Business Intelligence", description: "Vue d'ensemble stratégique" },
      ],
      benefits: ["Interfaces intuitives", "Temps réel", "Personnalisation complète", "Multi-plateforme"],
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&auto=format",
    },
    {
      id: "mobile",
      icon: Smartphone,
      title: "Développement Mobile",
      tagline: "Votre app dans la poche de vos clients",
      description: "Applications mobiles natives et cross-platform avec une expérience utilisateur exceptionnelle et des performances optimales.",
      color: "#2ECC71",
      offerings: [
        { name: "Applications sur mesure", description: "iOS, Android ou cross-platform" },
        { name: "UI/UX Design", description: "Expérience utilisateur optimale" },
        { name: "Intégrations API", description: "Connexion à vos systèmes existants" },
        { name: "Publication", description: "Déploiement sur les stores" },
      ],
      benefits: ["Performance native", "Design moderne", "Sécurité renforcée", "Support post-lancement"],
      img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop&auto=format",
    },
  ];

  return (
    <div style={{ fontFamily: INTER }}>
      <PageHero
        title="Nos Services"
        subtitle="Des solutions complètes pour accélérer votre transformation digitale et maximiser votre impact business."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-28">
        {services.map((service, index) => (
          <div key={service.id} id={service.id} className="scroll-mt-24">
            <div className={`grid lg:grid-cols-2 gap-14 items-center ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              {/* Content */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${service.color}18` }}>
                    <service.icon size={24} style={{ color: service.color }} />
                  </div>
                  <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: service.color }}>{service.tagline}</span>
                </div>
                <h2 className="text-4xl font-black text-[#0B1437] mb-4" style={{ fontFamily: MONTSERRAT }}>{service.title}</h2>
                <p className="text-[#6B7A9A] text-lg leading-relaxed mb-8">{service.description}</p>

                <div className="grid grid-cols-2 gap-3 mb-8">
                  {service.offerings.map((o, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl" style={{ background: "#F7F9FC" }}>
                      <CheckCircle2 size={18} style={{ color: service.color }} className="flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-[#0B1437] text-sm">{o.name}</div>
                        <div className="text-[#6B7A9A] text-xs mt-0.5">{o.description}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <Link to="/contact">
                  <button
                    className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white rounded-lg transition-all hover:brightness-110"
                    style={{ background: `linear-gradient(135deg, ${service.color}dd, ${service.color})`, fontFamily: INTER }}
                  >
                    Demander un devis <ArrowRight size={16} />
                  </button>
                </Link>
              </div>

              {/* Visual */}
              <div className="relative">
                <img
                  src={service.img}
                  alt={service.title}
                  className="rounded-2xl w-full h-80 object-cover bg-[#EEF2FF]"
                />
                {/* Benefits overlay */}
                <div
                  className="absolute bottom-4 right-4 left-4 p-5 rounded-xl backdrop-blur-sm"
                  style={{ background: "rgba(8,13,42,0.85)" }}
                >
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-3" style={{ fontFamily: INTER }}>Bénéfices clés</p>
                  <div className="grid grid-cols-2 gap-2">
                    {service.benefits.map((b, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: service.color }} />
                        <span className="text-white/80 text-xs">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #080D2A 0%, #1A0040 100%)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: MONTSERRAT }}>
            Besoin d'une solution sur mesure ?
          </h2>
          <p className="text-white/60 mb-8">Chaque projet est unique. Discutons de vos besoins pour créer la solution parfaite.</p>
          <Link to="/contact">
            <button
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold text-white rounded-lg transition-all hover:brightness-110"
              style={{ background: "linear-gradient(135deg, #FF5C35, #FF8C00)", fontFamily: INTER }}
            >
              Contactez-nous <ArrowRight size={16} />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
