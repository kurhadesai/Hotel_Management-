import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { adminNavGroups } from "../pages/admin/crudConfig";

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const linkClass = ({ isActive }) =>
    `block px-4 py-2.5 text-sm rounded transition-colors ${
      isActive ? "bg-gold-500 text-forest-900 font-semibold" : "text-ivory/80 hover:bg-forest-700"
    }`;

  return (
    <div className="min-h-screen flex bg-sage/40">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static z-40 inset-y-0 left-0 w-72 bg-forest-800 text-ivory flex flex-col transform transition-transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="px-6 py-6 border-b border-ivory/10">
          <p className="font-display text-2xl font-semibold">Sona Hotel</p>
          <p className="text-xs tracking-widest uppercase text-gold-300">Admin Panel</p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          <NavLink to="/admin" end className={linkClass}>
            Dashboard
          </NavLink>

          {adminNavGroups.map((group) => (
            <div key={group.title}>
              <p className="px-4 text-[11px] tracking-widest uppercase text-ivory/40 mb-2">{group.title}</p>
              <div className="space-y-1">
                {group.items.map((item) => (
                  <NavLink key={item.slug} to={`/admin/${item.slug}`} className={linkClass}>
                    {item.title}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}

          <div>
            <p className="px-4 text-[11px] tracking-widest uppercase text-ivory/40 mb-2">Front Desk</p>
            <div className="space-y-1">
              <NavLink to="/admin/bookings" className={linkClass}>Bookings</NavLink>
              <NavLink to="/admin/messages" className={linkClass}>Enquiries</NavLink>
            </div>
          </div>
        </nav>

        <div className="px-6 py-4 border-t border-ivory/10">
          <p className="text-sm text-ivory/70 mb-3">Signed in as <span className="text-ivory font-medium">{admin?.username}</span></p>
          <button onClick={handleLogout} className="w-full btn-outline !border-ivory/40 !text-ivory hover:!bg-ivory/10">
            Log out
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden flex items-center justify-between bg-forest-800 text-ivory px-4 py-3">
          <span className="font-display text-lg">Sona Hotel Admin</span>
          <button onClick={() => setSidebarOpen((v) => !v)} aria-label="Toggle menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
        </header>
        <main className="flex-1 p-6 lg:p-10 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
