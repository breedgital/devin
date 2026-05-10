import { useParams, Link } from "react-router";
import { Calendar, Clock, ArrowLeft, Share2, Bookmark, User, Tag } from "lucide-react";
import { useState } from "react";
import { categoryColors, categoryLabels, getImageUrl, getStoredBlogArticles, type BlogContentBlock } from "../data/blog";

const MONTSERRAT = "'Montserrat', sans-serif";
const INTER = "'Inter', sans-serif";

function ArticleBlock({ block }: { block: BlogContentBlock }) {
  if (block.type === "heading") {
    return (
      <h2 className="text-3xl font-black text-[#0B1437] mt-10 mb-5" style={{ fontFamily: MONTSERRAT }}>
        {block.text}
      </h2>
    );
  }

  if (block.type === "subheading") {
    return (
      <h3 className="text-2xl font-bold text-[#0B1437] mt-8 mb-4" style={{ fontFamily: MONTSERRAT }}>
        {block.text}
      </h3>
    );
  }

  if (block.type === "list") {
    return (
      <ul className="space-y-3 pl-5 mb-6 list-disc">
        {block.items.map((item) => (
          <li key={item} className="text-[#3A4563] leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    );
  }

  return <p className="text-[#3A4563] leading-8 mb-5">{block.text}</p>;
}

export default function BlogArticle() {
  const { slug } = useParams<{ slug: string }>();
  const [bookmarked, setBookmarked] = useState(false);
  const [shared, setShared] = useState(false);
  const article = slug
    ? getStoredBlogArticles().find((item) => item.slug === slug && item.status === "Publie")
    : null;

  const handleShare = async () => {
    const url = window.location.href;

    try {
      if (navigator.share && article) {
        await navigator.share({ title: article.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 2500);
      }
    } catch {
      setShared(false);
    }
  };

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ fontFamily: INTER }}>
        <div className="text-center px-4">
          <h1 className="text-3xl font-bold text-[#0B1437] mb-4" style={{ fontFamily: MONTSERRAT }}>
            Article non trouvé
          </h1>
          <Link to="/blog" className="text-[#FF5C35] font-semibold hover:underline">
            Retour au blog
          </Link>
        </div>
      </div>
    );
  }

  const cat = categoryColors[article.category] || { color: "#6B7A9A", bg: "#6B7A9A18" };

  return (
    <div style={{ fontFamily: INTER }}>
      <section className="relative min-h-[520px] h-[60vh] overflow-hidden">
        <img
          src={getImageUrl(article.image, 1920, 800)}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #080D2A 0%, rgba(8,13,42,0.62) 100%)" }} />

        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
            <Link to="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
              <ArrowLeft size={18} />
              <span className="text-sm font-medium">Retour au blog</span>
            </Link>

            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4" style={{ background: cat.bg, color: cat.color }}>
              {categoryLabels[article.category]}
            </span>

            <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight" style={{ fontFamily: MONTSERRAT }}>
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-white/70 text-sm">
              <span className="flex items-center gap-2">
                <User size={16} />
                {article.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                {article.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={16} />
                {article.readTime} de lecture
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: "#F7F9FC" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <aside className="lg:col-span-2 lg:sticky lg:top-24 self-start">
              <div className="flex lg:flex-col gap-4">
                <button
                  onClick={() => setBookmarked(!bookmarked)}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border transition-all"
                  style={{
                    borderColor: bookmarked ? "#FF5C35" : "rgba(11,20,55,0.1)",
                    background: bookmarked ? "#FF5C3510" : "white",
                    color: bookmarked ? "#FF5C35" : "#6B7A9A",
                  }}
                >
                  <Bookmark size={18} fill={bookmarked ? "#FF5C35" : "none"} />
                  <span className="text-sm font-medium hidden lg:inline">Sauvegarder</span>
                </button>

                <button
                  onClick={handleShare}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border transition-all hover:border-[#FF5C35] hover:bg-[#FF5C3510]"
                  style={{ borderColor: "rgba(11,20,55,0.1)", background: "white", color: "#6B7A9A" }}
                >
                  <Share2 size={18} />
                  <span className="text-sm font-medium hidden lg:inline">{shared ? "Copié" : "Partager"}</span>
                </button>
              </div>
            </aside>

            <article className="lg:col-span-10 bg-white rounded-2xl p-8 lg:p-12 shadow-sm">
              {article.content.map((block, index) => (
                <ArticleBlock key={`${block.type}-${index}`} block={block} />
              ))}

              <div className="mt-12 pt-8 border-t" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
                <div className="flex items-center gap-2 mb-4">
                  <Tag size={18} style={{ color: "#6B7A9A" }} />
                  <span className="text-sm font-semibold text-[#6B7A9A]">Tags :</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: "#EEF2FF", color: "#6B7A9A" }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 p-6 rounded-xl" style={{ background: "#F7F9FC" }}>
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl" style={{ background: "linear-gradient(135deg, #4FC3F7, #9B59B6)" }}>
                    {article.author.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>
                      {article.author}
                    </h3>
                    <p className="text-sm text-[#6B7A9A]">Equipe BREEDGITAL</p>
                  </div>
                </div>
                <p className="text-sm text-[#6B7A9A] leading-relaxed">
                  Expert en developpement web, Data et Intelligence Artificielle. Passionne par la transformation digitale des entreprises algeriennes.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ background: "linear-gradient(135deg, #080D2A 0%, #1A0040 100%)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-white mb-4" style={{ fontFamily: MONTSERRAT }}>
            Prêt à transformer votre entreprise ?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Discutons de votre projet et découvrez comment nous pouvons vous accompagner.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <button className="px-8 py-4 rounded-xl text-sm font-bold text-white transition-all hover:brightness-110" style={{ background: "linear-gradient(135deg, #FF5C35, #FF8C00)", fontFamily: INTER }}>
                Demander un devis
              </button>
            </Link>
            <Link to="/services">
              <button className="px-8 py-4 rounded-xl text-sm font-bold text-white border border-white/20 transition-all hover:bg-white/10" style={{ fontFamily: INTER }}>
                Découvrir nos services
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
