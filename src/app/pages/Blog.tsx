import { useState } from "react";
import { Link } from "react-router";
import { Calendar, Clock, ArrowRight, TrendingUp, Lightbulb, Code2, Database } from "lucide-react";
import {
  blogCategories,
  categoryColors,
  categoryLabels,
  getImageUrl,
  getStoredBlogArticles,
  type BlogCategory,
} from "../data/blog";

const MONTSERRAT = "'Montserrat', sans-serif";
const INTER = "'Inter', sans-serif";

const categoryIcons: Record<BlogCategory, typeof Lightbulb> = {
  IA: Lightbulb,
  Data: Database,
  Developpement: Code2,
  "Transformation Digitale": TrendingUp,
};

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [blogPosts] = useState(() => getStoredBlogArticles().filter((post) => post.status === "Publie"));

  const filtered = activeCategory === "Tous" ? blogPosts : blogPosts.filter((p) => p.category === activeCategory);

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
            <span className="text-[#6B7A9A] text-xs font-medium tracking-wider uppercase">Blog & Actualités</span>
          </div>
          <h1 className="text-5xl font-black text-[#080D2A] mb-5" style={{ fontFamily: MONTSERRAT }}>Ressources & Insights</h1>
          <p className="text-[#3A4563] text-lg max-w-2xl mx-auto">
            Actualités, conseils et tendances en développement, Data et Intelligence Artificielle.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="py-8 bg-white border-b" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {blogCategories.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-5 py-2 rounded-full text-sm font-semibold transition-all"
                  style={{
                    fontFamily: INTER,
                    background: active ? "linear-gradient(135deg, #FF5C35, #FF8C00)" : "#F7F9FC",
                    color: active ? "#fff" : "#6B7A9A",
                  }}
                >
                  {cat === "Tous" ? cat : categoryLabels[cat]}
                  <span className="ml-2 text-xs opacity-70">
                    ({cat === "Tous" ? blogPosts.length : blogPosts.filter((p) => p.category === cat).length})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-16" style={{ background: "#F7F9FC" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((post) => {
              const cat = categoryColors[post.category] || { color: "#6B7A9A", bg: "#6B7A9A18" };
              const Icon = categoryIcons[post.category];
              return (
                <Link key={post.slug} to={`/blog/${post.slug}`}>
                  <article
                    className="bg-white rounded-2xl overflow-hidden border transition-all hover:shadow-xl hover:-translate-y-1 group cursor-pointer"
                    style={{ borderColor: "rgba(11,20,55,0.07)" }}
                  >
                  <div className="relative h-48 overflow-hidden bg-[#EEF2FF]">
                    {post.image ? (
                      <img
                        src={getImageUrl(post.image)}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center" style={{ background: cat.bg }}>
                        <Icon size={56} style={{ color: cat.color, opacity: 0.5 }} />
                      </div>
                    )}
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,13,42,0.6) 0%, transparent 60%)" }} />
                    <span
                      className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ background: cat.bg, color: cat.color, backdropFilter: "blur(8px)" }}
                    >
                      {categoryLabels[post.category]}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-[#6B7A9A] mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={12} />
                        {post.readTime} de lecture
                      </span>
                    </div>
                    <h2 className="text-[#0B1437] font-bold text-lg leading-snug mb-3 group-hover:text-[#FF5C35] transition-colors line-clamp-2" style={{ fontFamily: MONTSERRAT }}>
                      {post.title}
                    </h2>
                    <p className="text-[#6B7A9A] text-sm leading-relaxed line-clamp-3 mb-5">{post.excerpt}</p>
                    <div className="flex items-center gap-1 text-sm font-semibold" style={{ color: cat.color }}>
                      Lire la suite <ArrowRight size={14} />
                    </div>
                  </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #080D2A 0%, #1A0040 100%)" }}>
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="text-4xl mb-5">📬</div>
          <h2 className="text-4xl font-black text-white mb-3" style={{ fontFamily: MONTSERRAT }}>Restez informé</h2>
          <p className="text-white/60 mb-8">
            Inscrivez-vous à notre newsletter pour recevoir nos derniers articles et actualités tech directement dans votre boîte mail.
          </p>
          {subscribed ? (
            <div className="py-6 px-8 rounded-2xl border border-[#2ECC71]/30 bg-[#2ECC71]/10">
              <p className="text-[#2ECC71] font-semibold">✓ Merci ! Vous êtes maintenant inscrit(e).</p>
            </div>
          ) : (
            <form
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}
            >
              <input
                type="email"
                required
                placeholder="votre.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-5 py-3 rounded-xl text-sm text-[#0B1437] outline-none border border-transparent focus:border-[#FF5C35]"
                style={{ background: "rgba(255,255,255,0.1)", color: "#ffffff", fontFamily: INTER }}
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl text-sm font-bold text-white flex-shrink-0 hover:brightness-110 transition-all"
                style={{ background: "linear-gradient(135deg, #FF5C35, #FF8C00)", fontFamily: INTER }}
              >
                S'inscrire
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
