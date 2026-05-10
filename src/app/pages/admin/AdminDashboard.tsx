import { FileText, Eye, MessageSquare, TrendingUp, Calendar, Clock } from "lucide-react";
import { useState } from "react";
import { categoryColors, categoryLabels, getStoredBlogArticles } from "../../data/blog";

const MONTSERRAT = "'Montserrat', sans-serif";
const INTER = "'Inter', sans-serif";

export default function AdminDashboard() {
  const [articles] = useState(() => getStoredBlogArticles());
  const publishedArticles = articles.filter((article) => article.status === "Publie");
  const totalViews = articles.reduce((sum, article) => sum + article.views, 0);

  const stats = [
    { icon: FileText, label: "Articles publiés", value: String(publishedArticles.length), change: `${articles.length} articles au total`, color: "#4FC3F7" },
    { icon: Eye, label: "Vues totales", value: totalViews.toLocaleString("fr-FR"), change: "Données locales", color: "#9B59B6" },
    { icon: MessageSquare, label: "Commentaires", value: "48", change: "+5 cette semaine", color: "#2ECC71" },
    { icon: TrendingUp, label: "Taux d'engagement", value: "24%", change: "+3% ce mois", color: "#FF5C35" },
  ];

  const recentArticles = articles.slice(0, 3);

  const recentActivity = [
    { type: "publish", text: "Article 'L'IA au service des entreprises' publié", time: "Il y a 2 jours" },
    { type: "comment", text: "Nouveau commentaire sur 'Data Analytics'", time: "Il y a 3 jours" },
    { type: "edit", text: "Article 'Tendances web 2026' modifié", time: "Il y a 5 jours" },
    { type: "view", text: "Pic de trafic détecté (+45%)", time: "Il y a 1 semaine" },
  ];

  return (
    <div style={{ fontFamily: INTER }}>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-6 border" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl" style={{ background: `${stat.color}15` }}>
                <stat.icon size={24} style={{ color: stat.color }} />
              </div>
            </div>
            <h3 className="text-3xl font-black text-[#0B1437] mb-1" style={{ fontFamily: MONTSERRAT }}>
              {stat.value}
            </h3>
            <p className="text-sm text-[#6B7A9A] mb-2">{stat.label}</p>
            <p className="text-xs font-semibold" style={{ color: stat.color }}>
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent articles */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
          <h2 className="text-xl font-bold text-[#0B1437] mb-6" style={{ fontFamily: MONTSERRAT }}>
            Articles récents
          </h2>
          <div className="space-y-4">
            {recentArticles.map((article) => {
              const cat = categoryColors[article.category];
              return (
              <div
                key={article.slug}
                className="flex items-start justify-between p-4 rounded-xl border hover:border-[#FF5C35] transition-all cursor-pointer"
                style={{ borderColor: "rgba(11,20,55,0.08)", background: "#F7F9FC" }}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="px-2 py-1 rounded text-xs font-semibold"
                      style={{ background: cat.bg, color: cat.color }}
                    >
                      {categoryLabels[article.category]}
                    </span>
                    <span
                      className="px-2 py-1 rounded text-xs font-semibold"
                      style={{
                        background: article.status === "Publie" ? "#2ECC7118" : "#FFA50018",
                        color: article.status === "Publie" ? "#2ECC71" : "#FFA500",
                      }}
                    >
                      {article.status === "Publie" ? "Publié" : "Brouillon"}
                    </span>
                  </div>
                  <h3 className="font-semibold text-[#0B1437] mb-2 line-clamp-1">{article.title}</h3>
                  <div className="flex items-center gap-4 text-xs text-[#6B7A9A]">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye size={12} />
                      {article.views} vues
                    </span>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>

        {/* Activity feed */}
        <div className="bg-white rounded-xl p-6 border" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
          <h2 className="text-xl font-bold text-[#0B1437] mb-6" style={{ fontFamily: MONTSERRAT }}>
            Activité récente
          </h2>
          <div className="space-y-4">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-start gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                  style={{
                    background:
                      activity.type === "publish"
                        ? "#2ECC7118"
                        : activity.type === "comment"
                        ? "#4FC3F718"
                        : activity.type === "edit"
                        ? "#FF5C3518"
                        : "#9B59B618",
                  }}
                >
                  {activity.type === "publish" && <FileText size={14} style={{ color: "#2ECC71" }} />}
                  {activity.type === "comment" && <MessageSquare size={14} style={{ color: "#4FC3F7" }} />}
                  {activity.type === "edit" && <FileText size={14} style={{ color: "#FF5C35" }} />}
                  {activity.type === "view" && <TrendingUp size={14} style={{ color: "#9B59B6" }} />}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#0B1437] mb-1">{activity.text}</p>
                  <p className="text-xs text-[#6B7A9A] flex items-center gap-1">
                    <Clock size={10} />
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
