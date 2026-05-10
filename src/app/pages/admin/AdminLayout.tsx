import { Outlet, Link, useNavigate, useLocation } from "react-router";
import { LayoutDashboard, FileText, Settings, LogOut, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const MONTSERRAT = "'Montserrat', sans-serif";
const INTER = "'Inter', sans-serif";

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => typeof window !== "undefined" && !!localStorage.getItem("isAdminLoggedIn"),
  );

  // Vérifier si l'utilisateur est connecté
  useEffect(() => {
    const isLoggedIn = !!localStorage.getItem("isAdminLoggedIn");
    if (!isLoggedIn) {
      navigate("/admin/login");
    }
    setIsAuthenticated(isLoggedIn);
  }, [navigate]);

  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/admin/login");
  };

  const navItems = [
    { icon: LayoutDashboard, label: "Tableau de bord", path: "/admin/dashboard" },
    { icon: FileText, label: "Articles", path: "/admin/articles" },
    { icon: Settings, label: "Paramètres", path: "/admin/settings" },
  ];

  return (
    <div className="min-h-screen flex" style={{ fontFamily: INTER, background: "#F7F9FC" }}>
      {/* Sidebar Desktop */}
      <aside
        className="hidden lg:flex lg:flex-col lg:w-64 border-r"
        style={{ background: "#080D2A", borderColor: "rgba(255,255,255,0.1)" }}
      >
        {/* Logo */}
        <div className="p-6 border-b" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          <Link to="/">
            <div
              className="text-2xl font-black"
              style={{
                fontFamily: MONTSERRAT,
                background: "linear-gradient(135deg, #4FC3F7 0%, #9B59B6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              BREEDGITAL
            </div>
          </Link>
          <p className="text-white/50 text-xs mt-1">Administration</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <button
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left"
                  style={{
                    background: isActive ? "rgba(255,92,53,0.15)" : "transparent",
                    color: isActive ? "#FF5C35" : "rgba(255,255,255,0.7)",
                  }}
                >
                  <item.icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </button>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-white/70 hover:bg-white/5"
          >
            <LogOut size={20} />
            <span className="font-medium">Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Sidebar Mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />

          {/* Sidebar */}
          <aside
            className="absolute left-0 top-0 bottom-0 w-64 flex flex-col"
            style={{ background: "#080D2A" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
              <Link to="/">
                <div
                  className="text-2xl font-black"
                  style={{
                    fontFamily: MONTSERRAT,
                    background: "linear-gradient(135deg, #4FC3F7 0%, #9B59B6 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  BREEDGITAL
                </div>
              </Link>
              <button onClick={() => setSidebarOpen(false)} className="text-white/70 hover:text-white">
                <X size={24} />
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}>
                    <button
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left"
                      style={{
                        background: isActive ? "rgba(255,92,53,0.15)" : "transparent",
                        color: isActive ? "#FF5C35" : "rgba(255,255,255,0.7)",
                      }}
                    >
                      <item.icon size={20} />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </Link>
                );
              })}
            </nav>

            {/* Logout */}
            <div className="p-4 border-t" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-white/70 hover:bg-white/5"
              >
                <LogOut size={20} />
                <span className="font-medium">Déconnexion</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="bg-white border-b px-4 lg:px-8 py-4" style={{ borderColor: "rgba(11,20,55,0.08)" }}>
          <div className="flex items-center justify-between">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-[#0B1437]">
              <Menu size={24} />
            </button>
            <div className="hidden lg:block">
              <h1 className="text-xl font-bold text-[#0B1437]" style={{ fontFamily: MONTSERRAT }}>
                {navItems.find((item) => item.path === location.pathname)?.label || "Administration"}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-[#0B1437]">Admin</p>
                <p className="text-xs text-[#6B7A9A]">admin@breedgital.com</p>
              </div>
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                style={{ background: "linear-gradient(135deg, #4FC3F7, #9B59B6)" }}
              >
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
