import { useState } from "react";
import { useNavigate } from "react-router";
import { Lock, Mail, AlertCircle } from "lucide-react";

const MONTSERRAT = "'Montserrat', sans-serif";
const INTER = "'Inter', sans-serif";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulation de connexion (remplacer par vraie auth)
    setTimeout(() => {
      if (email === "admin@breedgital.com" && password === "admin123") {
        localStorage.setItem("isAdminLoggedIn", "true");
        navigate("/admin/dashboard");
      } else {
        setError("Email ou mot de passe incorrect");
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background: "linear-gradient(135deg, #080D2A 0%, #0D0A3A 50%, #150520 100%)",
        fontFamily: INTER,
      }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block mb-4">
            <div
              className="text-3xl font-black px-4 py-2 rounded-xl"
              style={{
                fontFamily: MONTSERRAT,
                background: "linear-gradient(135deg, #4FC3F7 0%, #9B59B6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              BREEDGITAL
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: MONTSERRAT }}>
            Espace Administrateur
          </h1>
          <p className="text-white/60">Connectez-vous pour accéder au tableau de bord</p>
        </div>

        {/* Login form */}
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Error message */}
            {error && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                <AlertCircle size={20} className="text-red-400 flex-shrink-0" />
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@breedgital.com"
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:border-[#FF5C35] transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Mot de passe</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:border-[#FF5C35] transition-colors"
                />
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-bold text-white transition-all hover:brightness-110 disabled:opacity-50"
              style={{ background: "linear-gradient(135deg, #FF5C35, #FF8C00)" }}
            >
              {loading ? "Connexion..." : "Se connecter"}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-white/60 text-xs mb-2 font-semibold">Identifiants de démonstration :</p>
            <p className="text-white/80 text-xs">Email : admin@breedgital.com</p>
            <p className="text-white/80 text-xs">Mot de passe : admin123</p>
          </div>
        </div>

        {/* Back to site */}
        <div className="text-center mt-6">
          <a href="/" className="text-white/60 text-sm hover:text-white transition-colors">
            ← Retour au site
          </a>
        </div>
      </div>
    </div>
  );
}
