import { Link, useNavigate } from "react-router-dom";
import { FileText, LogOut, LayoutDashboard, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
            <FileText size={20} />
          </div>
          <span className="text-lg font-bold tracking-tight text-gray-900">
            Resume<span className="gradient-text">AI</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          <Link to="/" className="px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-brand-700">
            Home
          </Link>
          {user ? (
            <>
              <Link to="/dashboard" className="px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-brand-700">
                Dashboard
              </Link>
              <Link to="/builder" className="px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-brand-700">
                Builder
              </Link>
              <div className="mx-3 flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white uppercase">
                  {user.name.charAt(0)}
                </div>
                <span className="text-sm font-medium text-brand-900">{user.name}</span>
              </div>
              <button onClick={handleLogout} className="btn-secondary !py-2 !px-4">
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-brand-700">
                Login
              </Link>
              <Link to="/signup" className="btn-primary !py-2">
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-brand-50 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-gray-700 hover:bg-brand-50">
              Home
            </Link>
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-gray-700 hover:bg-brand-50">
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
                <Link to="/builder" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-gray-700 hover:bg-brand-50">
                  <FileText size={18} /> Builder
                </Link>
                <div className="flex items-center gap-2 px-4 py-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white uppercase">
                    {user.name.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-gray-900">{user.name}</span>
                </div>
                <button onClick={() => { handleLogout(); setMobileOpen(false); }} className="btn-secondary mt-2">
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 hover:bg-brand-50">
                  Login
                </Link>
                <Link to="/signup" onClick={() => setMobileOpen(false)} className="btn-primary mt-2">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
