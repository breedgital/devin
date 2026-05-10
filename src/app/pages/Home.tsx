import { Link } from "react-router";
import { ArrowRight, Code, Database, BarChart3, Smartphone, CheckCircle2, ChevronRight, Zap, Users, Award, TrendingUp } from "lucide-react";
import { useState } from "react";
import hero from "../../assets/hero.png";


const MONTSERRAT = "'Montserrat', sans-serif";
const INTER = "'Inter', sans-serif";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-8 h-[2px] bg-[#FF5C35]" />
      <span className="text-[#FF5C35] text-xs font-semibold tracking-[0.2em] uppercase" style={{ fontFamily: INTER }}>
        {children}
      </span>
    </div>
  );
}

function CoralButton({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to}>
      <button
        className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white rounded-lg transition-all hover:brightness-110 hover:shadow-xl hover:shadow-orange-500/20"
        style={{ background: "linear-gradient(135deg, #FF5C35 0%, #FF8C00 100%)", fontFamily: INTER }}
      >
        {children}
      </button>
    </Link>
  );
}

function GhostButton({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to}>
      <button
        className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold rounded-lg border transition-all"
        style={{
          fontFamily: INTER,
          color: "#0B1437",
          borderColor: "rgba(11,20,55,0.2)",
          background: "transparent",
        }}
      >
        {children}
      </button>
    </Link>
  );
}

export default function Home() {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      icon: Code,
      title: "Développement Web",
      description: "Sites vitrines, institutionnels, e-commerce et refontes complètes. Nous créons des expériences web rapides, modernes et optimisées SEO.",
      link: "/services#web",
      color: "#4FC3F7",
    },
    {
      icon: Database,
      title: "Data & Intelligence Artificielle",
      description: "Collecte, analyse avancée, Machine Learning et automatisation. Transformez vos données en avantage concurrentiel.",
      link: "/services#data",
      color: "#9B59B6",
    },
    {
      icon: BarChart3,
      title: "Dataviz",
      description: "Dashboards interactifs et visualisation de données en temps réel. Des décisions plus rapides grâce à des insights clairs.",
      link: "/services#dataviz",
      color: "#FF5C35",
    },
    {
      icon: Smartphone,
      title: "Développement Mobile",
      description: "Applications iOS et Android sur mesure avec un design UI/UX soigné. Performance native, expérience premium.",
      link: "/services#mobile",
      color: "#2ECC71",
    },
  ];

  const stats = [
    { value: "10+", label: "Projets livrés" },
    { value: "100%", label: "Clients satisfaits" },
    { value: "5+", label: "Technologies" },
    { value: "24/7", label: "Support" },
  ];

  const methodology = [
    { icon: "🎯", step: "01", title: "Analyse", desc: "Audit de vos besoins et définition des objectifs" },
    { icon: "✏️", step: "02", title: "Conception", desc: "UX/UI et architecture technique sur mesure" },
    { icon: "⚙️", step: "03", title: "Développement", desc: "Code de qualité avec technologies de pointe" },
    { icon: "🚀", step: "04", title: "Déploiement", desc: "Livraison, tests et accompagnement post-lancement" },
  ];

  const team = [
    {
      name: "Lyes Younes Asmar",
      role: "Co-Fondateur / Full Stack",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&auto=format",
    },
    {
      name: "Soltane Abou Obeida",
      role: "Co-Fondateur / Data & IA",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&auto=format",
    },
    {
      name: "Riadh Boundijia",
      role: "Co-Fondateur / Mobile",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&auto=format",
    },
  ];

  return (
    <div style={{ fontFamily: INTER }}>
      {/* ── HERO ── */}
        <section
          className="relative overflow-hidden min-h-[90vh] flex items-center"
          style={{
            background: `radial-gradient(
                circle at top left,
                rgba(99, 195, 209, 0.25),
                transparent 35%
              ),
              radial-gradient(
                circle at bottom right,
                rgba(245, 177, 186, 0.25),
                transparent 35%
              ),
              linear-gradient(
                135deg,
                #ffffff 0%,
                #f8fbfc 40%,
                #fdf7f8 100%
              )`
          }}
        >
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-20 pointer-events-none" style={{ background: "radial-gradient(circle, #9B59B6 0%, transparent 70%)" }} />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full opacity-15 pointer-events-none" style={{ background: "radial-gradient(circle, #00C8E8 0%, transparent 70%)" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8">
              <span className="w-2 h-2 rounded-full bg-[#00C8E8] animate-pulse" />
              <span className="text-gray-700 text-xs font-medium tracking-wider uppercase" style={{ fontFamily: INTER }}>
                Bureau d'études · Alger, Algérie
              </span>
            </div>

              <h1
                className="text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.05] text-gray-900 mb-6"
              style={{ fontFamily: MONTSERRAT }}
            >
              Building<br />
              <span
                style={{
                  background: "linear-gradient(90deg, #00C8E8 0%, #9B59B6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Bridges
              </span>{" "}
              to the<br />Digital World
            </h1>

            <p className="text-gray-700 text-lg leading-relaxed mb-10 max-w-xl">
              Startup spécialisée dans le développement web et mobile, la data et l'intelligence artificielle. Nous concevons des solutions digitales intelligentes pour accélérer votre transformation numérique.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <button
                  className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white rounded-lg transition-all hover:brightness-110 hover:shadow-xl hover:shadow-orange-500/20"
                  style={{ background: "#63c3d1", fontFamily: INTER }}
                >
                  Commencez votre projet <ArrowRight size={16} />
                </button>
              </Link>
              <Link to="/services">
                <button
                  className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-gray-800 rounded-lg border border-gray-300 hover:bg-gray-100 hover:text-gray-900 transition-all"
                  style={{ fontFamily: INTER }}
                >
                  Nos services <ChevronRight size={16} />
                </button>
              </Link>
            </div>

          </div>

          {/* Right — tech visual */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-[480px] h-[480px]">
              {/* Rotating ring */}
              <div
                className="absolute inset-0 rounded-full border border-[#00C8E8]/20 animate-spin"
                style={{ animationDuration: "20s" }}
              />
              <div
                className="absolute inset-6 rounded-full border border-[#9B59B6]/20 animate-spin"
                style={{ animationDuration: "15s", animationDirection: "reverse" }}
              />
              {/* Center image */}
              <div className="absolute inset-16 rounded-full overflow-hidden border-2 border-white/10">
                <img
                  src={hero}
                  alt="Intelligence artificielle"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #00C8E840 0%, #9B59B640 100%)" }} />
              </div>
              {/* Floating service chips - dispersed around the circle */}
              {[
                { label: "Web Dev", x: "left-40", y: "-top-2", color: "#4FC3F7" },
                { label: "AI", x: "right-6", y: "top-14", color: "#9B59B6" },
                { label: "Dataviz", x: "left-4", y: "bottom-14", color: "#FF5C35" },
                { label: "Mobile", x: "right-48", y: "bottom-0", color: "#2ECC71" },
                { label: "Cloud", x: "-left-12", y: "top-48", color: "#00C8E8" },
                { label: "UX/UI", x: "-right-14", y: "top-1/3", color: "#E91E63" },
                { label: "SEO", x: "-left-2", y: "bottom-36", color: "#FF9800" },
                { label: "E-commerce", x: "-right-2", y: "bottom-1/6", color: "#8BC34A" },
                { label: "API", x: "-left-2", y: "top-24", color: "#673AB7" },
                { label: "DevOps", x: "-right-6", y: "top-1/2", color: "#F44336" },
              ].map((chip) => (
                <div
                  key={chip.label}
                  className={`absolute ${chip.x} ${chip.y} px-4 py-2 rounded-full text-xs font-semibold text-white border`}
                  style={{
                    background: `${chip.color}22`,
                    borderColor: `${chip.color}50`,
                    color: chip.color,
                    fontFamily: INTER,
                  }}
                >
                  {chip.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── QUI SOMMES NOUS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionLabel>Qui sommes-nous ?</SectionLabel>
              <h2 className="text-4xl lg:text-5xl font-black text-[#0B1437] mb-6 leading-tight" style={{ fontFamily: MONTSERRAT }}>
                Votre partenaire<br />en transformation<br />digitale
              </h2>
              <p className="text-[#6B7A9A] leading-relaxed mb-6">
                BREEDGITAL est un bureau d'études algérien spécialisé en consulting IT, développement web & mobile, Data et Intelligence Artificielle. Nous accompagnons les entreprises et institutions dans leur révolution numérique avec des solutions innovantes et performantes.
              </p>
              <p className="text-[#6B7A9A] leading-relaxed mb-8">
                Notre équipe pluridisciplinaire combine expertise technique et vision business pour livrer des solutions qui créent un impact mesurable.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {["React / Next.js", "Python / ML", "Cloud & DevOps", "UI/UX Design"].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-1.5 text-xs font-semibold rounded-full"
                    style={{ background: "#EEF2FF", color: "#0B1437" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <GhostButton to="/about">
                En savoir plus <ChevronRight size={16} />
              </GhostButton>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop&auto=format"
                alt="Équipe BREEDGITAL"
                className="rounded-2xl object-cover w-full h-52 bg-[#EEF2FF]"
              />
              <img
                src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=300&fit=crop&auto=format"
                alt="Développement IA"
                className="rounded-2xl object-cover w-full h-52 bg-[#EEF2FF] mt-8"
              />
              <div
                className="rounded-2xl p-6 flex flex-col justify-center col-span-2"
                style={{ background: "linear-gradient(135deg, #080D2A, #1A0040)" }}
              >
                <div className="text-[#00C8E8] text-xs font-semibold tracking-widest uppercase mb-1">Notre slogan</div>
                <div className="text-white text-lg font-bold" style={{ fontFamily: MONTSERRAT }}>
                  "Building bridges to the digital world."
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-24" style={{ background: "#F7F9FC" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <SectionLabel>Nos services</SectionLabel>
            <h2 className="text-4xl font-black text-[#0B1437] mb-4" style={{ fontFamily: MONTSERRAT }}>
              Des solutions complètes pour<br />votre réussite digitale
            </h2>
            <p className="text-[#6B7A9A] max-w-xl mx-auto">
              Quatre domaines d'expertise complémentaires pour couvrir l'ensemble de vos besoins en transformation numérique.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, index) => (
              <Link key={index} to={service.link} className="group">
                <div
                  className="bg-white rounded-2xl p-7 h-full border transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1"
                  style={{ borderColor: "rgba(11,20,55,0.07)" }}
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${service.color}18` }}
                  >
                    <service.icon size={26} style={{ color: service.color }} />
                  </div>
                  <h3 className="text-[#0B1437] font-bold text-lg mb-3 leading-snug" style={{ fontFamily: MONTSERRAT }}>
                    {service.title}
                  </h3>
                  <p className="text-[#6B7A9A] text-sm leading-relaxed mb-5">{service.description}</p>
                  <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: service.color }}>
                    En savoir plus <ArrowRight size={13} />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <CoralButton to="/services">
              Tous nos services <ArrowRight size={16} />
            </CoralButton>
          </div>
        </div>
      </section>

      {/* ── MÉTHODOLOGIE ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <SectionLabel>Notre approche</SectionLabel>
            <h2 className="text-4xl font-black text-[#0B1437] mb-4" style={{ fontFamily: MONTSERRAT }}>
              Méthodologie
            </h2>
            <p className="text-[#6B7A9A] max-w-lg mx-auto">
              Un processus éprouvé, de la conception au déploiement, pour des résultats garantis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-[2px]" style={{ background: "linear-gradient(90deg, #FF5C35, #9B59B6, #00C8E8, #2ECC71)" }} />
            {methodology.map((step, i) => (
              <div key={i} className="text-center relative">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 text-3xl relative z-10 border-4 border-white"
                  style={{ background: "linear-gradient(135deg, #EEF2FF, #F0F4FF)" }}
                >
                  {step.icon}
                </div>
                <div className="text-xs font-black text-[#FF5C35] tracking-widest mb-1" style={{ fontFamily: MONTSERRAT }}>
                  {step.step}
                </div>
                <h3 className="text-[#0B1437] font-bold text-lg mb-2" style={{ fontFamily: MONTSERRAT }}>
                  {step.title}
                </h3>
                <p className="text-[#6B7A9A] text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ÉQUIPE ── */}
      <section className="py-24" style={{ background: "#F7F9FC" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <SectionLabel>Notre équipe</SectionLabel>
            <h2 className="text-4xl font-black text-[#0B1437] mb-4" style={{ fontFamily: MONTSERRAT }}>
              Les experts derrière BREEDGITAL
            </h2>
            <p className="text-[#6B7A9A] max-w-lg mx-auto">
              Une équipe passionnée qui combine expertise technique et créativité pour livrer l'excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, i) => (
              <div key={i} className="text-center group">
                <div className="relative mx-auto w-40 h-40 mb-5">
                  <div
                    className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: "linear-gradient(135deg, #00C8E8, #9B59B6)", padding: "2px" }}
                  />
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover bg-[#EEF2FF] border-4 border-white relative z-10 group-hover:scale-105 transition-transform"
                  />
                </div>
                <h3 className="text-[#0B1437] font-bold text-lg mb-1" style={{ fontFamily: MONTSERRAT }}>
                  {member.name}
                </h3>
                <p className="text-[#6B7A9A] text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #080D2A 0%, #1A0040 100%)" }}
      >
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block text-5xl mb-6">🚀</div>
          <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: MONTSERRAT }}>
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto">
            Discutons de vos besoins et créons ensemble la solution digitale qui fera la différence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CoralButton to="/contact">
              Nous contacter <ArrowRight size={16} />
            </CoralButton>
            <Link to="/careers">
              <button
                className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white/80 border border-white/20 rounded-lg hover:bg-white/10 hover:text-white transition-all"
                style={{ fontFamily: INTER }}
              >
                Rejoindre l'équipe <ChevronRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
