import { Save, Globe, Mail, Lock, Bell, Palette } from "lucide-react";
import { useState } from "react";

const MONTSERRAT = "'Montserrat', sans-serif";
const INTER = "'Inter', sans-serif";

export default function AdminSettings() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={{ fontFamily: INTER }}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-[#0B1437] mb-2" style={{ fontFamily: MONTSERRAT }}>
          Paramètres
        </h1>
        <p className="text-[#6B7A9A]">Gérez les paramètres de votre site et de votre compte</p>
      </div>

      {/* Success message */}
      {saved && (
        <div className="mb-6 p-4 rounded-xl bg-[#2ECC7118] border border-[#2ECC71]/20">
          <p className="text-[#2ECC71] font-semibold">✓ Paramètres enregistrés avec succès</p>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Site settings */}
        <div className="bg-white rounded-xl p-6 border" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg" style={{ background: "#4FC3F718" }}>
              <Globe size={20} style={{ color: "#4FC3F7" }} />
            </div>
            <h2 className="text-xl font-bold text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>
              Informations du site
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#0B1437] mb-2">Nom du site</label>
              <input
                type="text"
                defaultValue="BREEDGITAL"
                className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                style={{ borderColor: "rgba(11,20,55,0.15)" }}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B1437] mb-2">Description</label>
              <textarea
                rows={3}
                defaultValue="Bureau d'étude spécialisé en consulting IT, développement et Data/IA basé à Alger"
                className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                style={{ borderColor: "rgba(11,20,55,0.15)" }}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B1437] mb-2">URL du site</label>
              <input
                type="url"
                defaultValue="https://breedgital.com"
                className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                style={{ borderColor: "rgba(11,20,55,0.15)" }}
              />
            </div>
          </div>
        </div>

        {/* Email settings */}
        <div className="bg-white rounded-xl p-6 border" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg" style={{ background: "#9B59B618" }}>
              <Mail size={20} style={{ color: "#9B59B6" }} />
            </div>
            <h2 className="text-xl font-bold text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>
              Configuration Email
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#0B1437] mb-2">Email de contact</label>
              <input
                type="email"
                defaultValue="contact@breedgital.com"
                className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                style={{ borderColor: "rgba(11,20,55,0.15)" }}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B1437] mb-2">Email administrateur</label>
              <input
                type="email"
                defaultValue="admin@breedgital.com"
                className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                style={{ borderColor: "rgba(11,20,55,0.15)" }}
              />
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-xl p-6 border" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg" style={{ background: "#FF5C3518" }}>
              <Lock size={20} style={{ color: "#FF5C35" }} />
            </div>
            <h2 className="text-xl font-bold text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>
              Sécurité
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#0B1437] mb-2">Nouveau mot de passe</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                style={{ borderColor: "rgba(11,20,55,0.15)" }}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B1437] mb-2">Confirmer le mot de passe</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#FF5C35]"
                style={{ borderColor: "rgba(11,20,55,0.15)" }}
              />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl p-6 border" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg" style={{ background: "#2ECC7118" }}>
              <Bell size={20} style={{ color: "#2ECC71" }} />
            </div>
            <h2 className="text-xl font-bold text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>
              Notifications
            </h2>
          </div>

          <div className="space-y-4">
            <label className="flex items-center justify-between p-4 rounded-xl cursor-pointer hover:bg-[#F7F9FC]">
              <div>
                <div className="font-semibold text-[#0B1437] mb-1">Nouveaux commentaires</div>
                <div className="text-sm text-[#6B7A9A]">Recevoir une notification pour chaque nouveau commentaire</div>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-[#FF5C35]" />
            </label>

            <label className="flex items-center justify-between p-4 rounded-xl cursor-pointer hover:bg-[#F7F9FC]">
              <div>
                <div className="font-semibold text-[#0B1437] mb-1">Nouveaux articles</div>
                <div className="text-sm text-[#6B7A9A]">Notification lorsqu'un article est publié</div>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-[#FF5C35]" />
            </label>

            <label className="flex items-center justify-between p-4 rounded-xl cursor-pointer hover:bg-[#F7F9FC]">
              <div>
                <div className="font-semibold text-[#0B1437] mb-1">Rapports hebdomadaires</div>
                <div className="text-sm text-[#6B7A9A]">Recevoir un résumé hebdomadaire des statistiques</div>
              </div>
              <input type="checkbox" className="w-5 h-5 accent-[#FF5C35]" />
            </label>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-white rounded-xl p-6 border" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg" style={{ background: "#FFA50018" }}>
              <Palette size={20} style={{ color: "#FFA500" }} />
            </div>
            <h2 className="text-xl font-bold text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>
              Apparence
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#0B1437] mb-3">Couleur principale</label>
              <div className="flex gap-3">
                <button type="button" className="w-12 h-12 rounded-xl border-2 border-[#FF5C35]" style={{ background: "#FF5C35" }} />
                <button type="button" className="w-12 h-12 rounded-xl border-2 border-transparent" style={{ background: "#4FC3F7" }} />
                <button type="button" className="w-12 h-12 rounded-xl border-2 border-transparent" style={{ background: "#9B59B6" }} />
                <button type="button" className="w-12 h-12 rounded-xl border-2 border-transparent" style={{ background: "#2ECC71" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Save button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-bold text-white transition-all hover:brightness-110"
            style={{ background: "linear-gradient(135deg, #FF5C35, #FF8C00)" }}
          >
            <Save size={18} />
            Enregistrer les modifications
          </button>
        </div>
      </form>
    </div>
  );
}
