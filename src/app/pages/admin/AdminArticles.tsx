import { FormEvent, useMemo, useState } from "react";
import { Plus, Search, Edit2, Trash2, Eye, Calendar, Tag, RotateCcw } from "lucide-react";
import {
  blogCategories,
  categoryColors,
  categoryLabels,
  createSlug,
  getStoredBlogArticles,
  saveBlogArticles,
  seedBlogArticles,
  type BlogArticle,
  type BlogCategory,
  type BlogStatus,
} from "../../data/blog";

const MONTSERRAT = "'Montserrat', sans-serif";
const INTER = "'Inter', sans-serif";

type ArticleForm = {
  title: string;
  excerpt: string;
  category: BlogCategory;
  status: BlogStatus;
  author: string;
  readTime: string;
  image: string;
  tags: string;
  content: string;
};

const emptyForm: ArticleForm = {
  title: "",
  excerpt: "",
  category: "IA",
  status: "Brouillon",
  author: "Equipe BREEDGITAL",
  readTime: "5 min",
  image: "photo-1519389950473-47ba0277781c",
  tags: "",
  content: "",
};

function articleToForm(article: BlogArticle): ArticleForm {
  return {
    title: article.title,
    excerpt: article.excerpt,
    category: article.category,
    status: article.status,
    author: article.author,
    readTime: article.readTime,
    image: article.image,
    tags: article.tags.join(", "),
    content: article.content
      .map((block) => {
        if (block.type === "list") return block.items.map((item) => `- ${item}`).join("\n");
        if (block.type === "heading") return `## ${block.text}`;
        if (block.type === "subheading") return `### ${block.text}`;
        return block.text;
      })
      .join("\n\n"),
  };
}

function formToContent(content: string) {
  return content
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const lines = part.split("\n").map((line) => line.trim()).filter(Boolean);
      if (lines.every((line) => line.startsWith("- "))) {
        return { type: "list" as const, items: lines.map((line) => line.replace(/^- /, "")) };
      }

      if (lines.length === 1) {
        const single = lines[0];
        if (single.startsWith("### ")) {
          return { type: "subheading" as const, text: single.slice(4).trim() };
        }
        if (single.startsWith("## ")) {
          return { type: "heading" as const, text: single.slice(3).trim() };
        }
      }

      return { type: "paragraph" as const, text: part };
    });
}

export default function AdminArticles() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("Tous");
  const [showModal, setShowModal] = useState(false);
  const [editingArticle, setEditingArticle] = useState<BlogArticle | null>(null);
  const [form, setForm] = useState<ArticleForm>(emptyForm);
  const [articles, setArticles] = useState<BlogArticle[]>(() => getStoredBlogArticles());

  const filtered = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === "Tous" || article.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [articles, filterCategory, searchTerm]);

  const persistArticles = (nextArticles: BlogArticle[]) => {
    setArticles(nextArticles);
    saveBlogArticles(nextArticles);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet article ?")) {
      persistArticles(articles.filter((article) => article.id !== id));
    }
  };

  const handleEdit = (article: BlogArticle) => {
    setEditingArticle(article);
    setForm(articleToForm(article));
    setShowModal(true);
  };

  const handleCreate = () => {
    setEditingArticle(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const handleReset = () => {
    if (window.confirm("Restaurer les articles de démonstration ?")) {
      persistArticles(seedBlogArticles);
    }
  };

  const handleChange = <K extends keyof ArticleForm>(field: K, value: ArticleForm[K]) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const title = form.title.trim();
    if (!title) return;

    const existingSlugs = articles
      .filter((article) => article.id !== editingArticle?.id)
      .map((article) => article.slug);
    let slug = editingArticle?.slug || createSlug(title);
    let suffix = 2;

    while (existingSlugs.includes(slug)) {
      slug = `${createSlug(title)}-${suffix}`;
      suffix += 1;
    }

    const nextArticle: BlogArticle = {
      id: editingArticle?.id || Date.now(),
      slug,
      title,
      excerpt: form.excerpt.trim() || "Nouvel article BREEDGITAL.",
      category: form.category,
      date: editingArticle?.date || new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }),
      status: form.status,
      views: editingArticle?.views || 0,
      author: form.author.trim() || "Equipe BREEDGITAL",
      readTime: form.readTime.trim() || "5 min",
      image: form.image.trim() || "photo-1519389950473-47ba0277781c",
      tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      content: formToContent(form.content || form.excerpt || title),
    };

    const nextArticles = editingArticle
      ? articles.map((article) => (article.id === editingArticle.id ? nextArticle : article))
      : [nextArticle, ...articles];

    persistArticles(nextArticles);
    setShowModal(false);
  };

  return (
    <div style={{ fontFamily: INTER }}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-black text-[#0B1437] mb-2" style={{ fontFamily: MONTSERRAT }}>
            Gestion des articles
          </h1>
          <p className="text-[#6B7A9A]">{articles.length} articles au total, sauvegardés dans ce navigateur</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold border transition-all hover:bg-white"
            style={{ borderColor: "rgba(11,20,55,0.14)", color: "#6B7A9A" }}
          >
            <RotateCcw size={18} />
            Réinitialiser
          </button>
          <button
            onClick={handleCreate}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all hover:brightness-110"
            style={{ background: "linear-gradient(135deg, #FF5C35, #FF8C00)" }}
          >
            <Plus size={18} />
            Nouvel article
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border mb-6" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7A9A]" />
            <input
              type="text"
              placeholder="Rechercher un article..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border text-sm outline-none focus:border-[#FF5C35] transition-colors"
              style={{ borderColor: "rgba(11,20,55,0.15)", background: "#F7F9FC" }}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background: cat === filterCategory ? "linear-gradient(135deg, #FF5C35, #FF8C00)" : "#F7F9FC",
                  color: cat === filterCategory ? "#fff" : "#6B7A9A",
                  border: `1px solid ${cat === filterCategory ? "transparent" : "rgba(11,20,55,0.1)"}`,
                }}
              >
                {cat === "Tous" ? cat : categoryLabels[cat]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#F7F9FC", borderBottom: "1px solid rgba(11,20,55,0.08)" }}>
                {["Titre", "Catégorie", "Date", "Statut", "Vues", "Actions"].map((heading) => (
                  <th key={heading} className="px-6 py-4 text-left text-xs font-bold text-[#6B7A9A] uppercase tracking-wider">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((article) => {
                const cat = categoryColors[article.category];
                return (
                  <tr key={article.id} className="border-b hover:bg-[#F7F9FC] transition-colors" style={{ borderColor: "rgba(11,20,55,0.05)" }}>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-[#0B1437] max-w-md line-clamp-1">{article.title}</div>
                      <div className="text-xs text-[#6B7A9A] mt-1">/{article.slug}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold" style={{ background: cat.bg, color: cat.color }}>
                        <Tag size={12} />
                        {categoryLabels[article.category]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#6B7A9A]">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {article.date}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold"
                        style={{
                          background: article.status === "Publie" ? "#2ECC7118" : "#FFA50018",
                          color: article.status === "Publie" ? "#2ECC71" : "#FFA500",
                        }}
                      >
                        {article.status === "Publie" ? "Publié" : "Brouillon"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#6B7A9A]">
                      <span className="flex items-center gap-1">
                        <Eye size={14} />
                        {article.views}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleEdit(article)} className="p-2 rounded-lg transition-all hover:bg-[#4FC3F718]" title="Modifier">
                          <Edit2 size={16} style={{ color: "#4FC3F7" }} />
                        </button>
                        <button onClick={() => handleDelete(article.id)} className="p-2 rounded-lg transition-all hover:bg-[#FF5C3518]" title="Supprimer">
                          <Trash2 size={16} style={{ color: "#FF5C35" }} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#6B7A9A]">Aucun article trouvé</p>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(8,13,42,0.8)" }}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
              <h2 className="text-2xl font-bold text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>
                {editingArticle ? "Modifier l'article" : "Nouvel article"}
              </h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#0B1437] mb-2">Titre</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(event) => handleChange("title", event.target.value)}
                  className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                  style={{ borderColor: "rgba(11,20,55,0.15)" }}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0B1437] mb-2">Résumé</label>
                <textarea
                  rows={3}
                  value={form.excerpt}
                  onChange={(event) => handleChange("excerpt", event.target.value)}
                  className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                  style={{ borderColor: "rgba(11,20,55,0.15)" }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#0B1437] mb-2">Catégorie</label>
                  <select
                    value={form.category}
                    onChange={(event) => handleChange("category", event.target.value as BlogCategory)}
                    className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                    style={{ borderColor: "rgba(11,20,55,0.15)" }}
                  >
                    {blogCategories.filter((cat) => cat !== "Tous").map((cat) => (
                      <option key={cat} value={cat}>
                        {categoryLabels[cat]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0B1437] mb-2">Statut</label>
                  <select
                    value={form.status}
                    onChange={(event) => handleChange("status", event.target.value as BlogStatus)}
                    className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                    style={{ borderColor: "rgba(11,20,55,0.15)" }}
                  >
                    <option value="Publie">Publié</option>
                    <option value="Brouillon">Brouillon</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#0B1437] mb-2">Auteur</label>
                  <input
                    value={form.author}
                    onChange={(event) => handleChange("author", event.target.value)}
                    className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                    style={{ borderColor: "rgba(11,20,55,0.15)" }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0B1437] mb-2">Temps de lecture</label>
                  <input
                    value={form.readTime}
                    onChange={(event) => handleChange("readTime", event.target.value)}
                    className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                    style={{ borderColor: "rgba(11,20,55,0.15)" }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0B1437] mb-2">Image Unsplash ID</label>
                <input
                  value={form.image}
                  onChange={(event) => handleChange("image", event.target.value)}
                  className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                  style={{ borderColor: "rgba(11,20,55,0.15)" }}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0B1437] mb-2">Tags, séparés par des virgules</label>
                <input
                  value={form.tags}
                  onChange={(event) => handleChange("tags", event.target.value)}
                  className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                  style={{ borderColor: "rgba(11,20,55,0.15)" }}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0B1437] mb-2">Contenu</label>
                <textarea
                  rows={8}
                  value={form.content}
                  onChange={(event) => handleChange("content", event.target.value)}
                  placeholder="Séparez les blocs par une ligne vide. Préfixez les titres avec ## et les sous-titres avec ###. Commencez les listes avec - "
                  className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                  style={{ borderColor: "rgba(11,20,55,0.15)" }}
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-3 rounded-xl border font-semibold transition-all"
                  style={{ borderColor: "rgba(11,20,55,0.2)", color: "#6B7A9A" }}
                >
                  Annuler
                </button>
                <button type="submit" className="px-6 py-3 rounded-xl font-bold text-white transition-all hover:brightness-110" style={{ background: "linear-gradient(135deg, #FF5C35, #FF8C00)" }}>
                  {editingArticle ? "Enregistrer" : "Créer l'article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
