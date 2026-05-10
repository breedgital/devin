import { Link } from "react-router";
import { ArrowRight, ExternalLink, CheckCircle2 } from "lucide-react";

const MONTSERRAT = "'Montserrat', sans-serif";
const INTER = "'Inter', sans-serif";

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  "Disponible": { label: "Disponible", color: "#2ECC71", bg: "#2ECC7118" },
  "Beta": { label: "Beta", color: "#FF8C00", bg: "#FF8C0018" },
  "Développement": { label: "En développement", color: "#9B59B6", bg: "#9B59B618" },
};

const catColors: Record<string, string> = {
  "Data & IA": "#9B59B6",
  "Développement Web": "#4FC3F7",
  "IA": "#9B59B6",
  "Mobile": "#2ECC71",
};

export default function Products() {
  const products = [
    {
      title: "Dashboard Analytics Pro",
      category: "Data & IA",
      description: "Solution complète d'analyse de données avec visualisations interactives, rapports automatisés et alertes intelligentes.",
      features: ["Visualisations temps réel", "Rapports personnalisables", "Intégration multi-sources", "Alertes intelligentes"],
      useCases: ["Suivi KPIs entreprise", "Analyse marketing", "Monitoring opérationnel"],
      status: "Disponible",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=350&fit=crop&auto=format",
    },
    {
      title: "SmartForm Builder",
      category: "Développement Web",
      description: "Créateur de formulaires intelligents avec validation automatique, logique conditionnelle et intégration CRM native.",
      features: ["Éditeur drag & drop", "Validation intelligente", "Multi-étapes", "Intégrations API"],
      useCases: ["Formulaires de contact", "Enquêtes clients", "Collecte de données"],
      status: "Disponible",
      img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=350&fit=crop&auto=format",
    },
    {
      title: "AI Document Analyzer",
      category: "IA",
      description: "Analyse automatique de documents avec extraction de données, classification intelligente et API REST intégrée.",
      features: ["OCR avancé", "Classification automatique", "Extraction de données", "API REST"],
      useCases: ["Traitement de factures", "Analyse de contrats", "Gestion documentaire"],
      status: "Beta",
      img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&h=350&fit=crop&auto=format",
    },
    {
      title: "Mobile Commerce Suite",
      category: "Mobile",
      description: "Solution e-commerce mobile complète avec catalogue produits, paiement intégré et gestion de stock en temps réel.",
      features: ["Catalogue produits", "Paiement sécurisé", "Gestion commandes", "Notifications push"],
      useCases: ["Boutique en ligne", "Marketplace", "Vente directe"],
      status: "Développement",
      img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=350&fit=crop&auto=format",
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
            <span className="w-2 h-2 rounded-full bg-[#FF5C35]" />
            <span className="text-[#6B7A9A] text-xs font-medium tracking-wider uppercase">Nos produits</span>
          </div>
          <h1 className="text-5xl font-black text-[#080D2A] mb-5" style={{ fontFamily: MONTSERRAT }}>Solutions prêtes à l'emploi</h1>
          <p className="text-[#3A4563] text-lg max-w-2xl mx-auto">
            Des produits développés avec notre expertise en développement et intelligence artificielle, adaptables à vos besoins.
          </p>
        </div>
      </section>

      {/* Products grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {products.map((product, i) => {
              const color = catColors[product.category] || "#4FC3F7";
              const status = statusConfig[product.status];
              return (
                <div
                  key={i}
                  className="rounded-2xl overflow-hidden border transition-all hover:shadow-xl group"
                  style={{ borderColor: "rgba(11,20,55,0.08)" }}
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden bg-[#EEF2FF]">
                    <img
                      src={product.img}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,13,42,0.7) 0%, transparent 60%)" }} />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold"
                        style={{ background: `${color}22`, color, borderColor: `${color}40`, border: "1px solid" }}
                      >
                        {product.category}
                      </span>
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold"
                        style={{ background: status.bg, color: status.color }}
                      >
                        {status.label}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-7">
                    <h2 className="text-2xl font-black text-[#0B1437] mb-2" style={{ fontFamily: MONTSERRAT }}>{product.title}</h2>
                    <p className="text-[#6B7A9A] text-sm leading-relaxed mb-5">{product.description}</p>

                    {/* Features */}
                    <div className="mb-5">
                      <p className="text-xs font-semibold text-[#0B1437] tracking-wider uppercase mb-3">Fonctionnalités clés</p>
                      <div className="grid grid-cols-2 gap-2">
                        {product.features.map((f, j) => (
                          <div key={j} className="flex items-center gap-2">
                            <CheckCircle2 size={14} style={{ color }} />
                            <span className="text-[#6B7A9A] text-sm">{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Use cases */}
                    <div className="mb-6">
                      <p className="text-xs font-semibold text-[#0B1437] tracking-wider uppercase mb-3">Cas d'usage</p>
                      <div className="flex flex-wrap gap-2">
                        {product.useCases.map((u, j) => (
                          <span
                            key={j}
                            className="px-3 py-1 rounded-full text-xs font-medium"
                            style={{ background: "#EEF2FF", color: "#0B1437" }}
                          >
                            {u}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Link to="/contact" className="flex-1">
                        <button
                          className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold text-white rounded-xl transition-all hover:brightness-110"
                          style={{ background: `linear-gradient(135deg, ${color}cc, ${color})`, fontFamily: INTER }}
                        >
                          Demander une démo <ArrowRight size={15} />
                        </button>
                      </Link>
                      <button
                        className="w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0 hover:bg-[#EEF2FF] transition-all"
                        style={{ borderColor: "rgba(11,20,55,0.12)" }}
                      >
                        <ExternalLink size={16} className="text-[#6B7A9A]" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #080D2A 0%, #1A0040 100%)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: MONTSERRAT }}>
            Besoin d'une solution personnalisée ?
          </h2>
          <p className="text-white/60 mb-8">
            Nos produits peuvent être adaptés ou nous pouvons développer une solution entièrement sur mesure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <button className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white rounded-lg hover:brightness-110 transition-all" style={{ background: "linear-gradient(135deg, #FF5C35, #FF8C00)", fontFamily: INTER }}>
                Discuter de mon projet <ArrowRight size={16} />
              </button>
            </Link>
            <Link to="/services">
              <button className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white/80 border border-white/20 rounded-lg hover:bg-white/10 transition-all" style={{ fontFamily: INTER }}>
                Voir nos services
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
