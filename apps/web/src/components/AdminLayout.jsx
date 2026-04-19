import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function AdminLayout({ children }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/admin" },
    { name: "Orders", path: "/admin/orders" },
    { name: "Products", path: "/admin/products" },
    { name: "Customers", path: "/admin/customers" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:static z-50 top-0 left-0 h-full w-64 bg-black text-white
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h3 className="font-bold text-lg">ADMIN</h3>
          <button className="md:hidden" onClick={() => setOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 p-3">
          {menu.map((item, i) => {
            const active = location.pathname === item.path;

            return (
              <Link
                key={i}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`
                  px-3 py-2 rounded text-sm transition-all duration-200
                  ${active
                    ? "bg-white text-black font-semibold"
                    : "hover:bg-white/10"}
                `}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* TOPBAR */}
        <div className="md:hidden flex items-center justify-between bg-white px-4 py-3 shadow sticky top-0 z-30">
          <button onClick={() => setOpen(true)}>
            <Menu size={20} />
          </button>
          <h1 className="font-bold text-sm">Admin Panel</h1>
        </div>

        {/* CONTENT */}
        <main className="flex-1 p-4 md:p-6 overflow-x-hidden">
          {children}
        </main>

      </div>
    </div>
  );
}