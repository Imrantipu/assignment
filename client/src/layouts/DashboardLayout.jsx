import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Toaster } from "react-hot-toast";

const linksByRole = (role) => {
  if (role === "admin") {
    return [
      { to: "/dashboard", label: "Overview" },
      { to: "/dashboard/manage-issues", label: "Manage Issues" },
      { to: "/dashboard/staff", label: "Staff" },
    ];
  }
  if (role === "staff") {
    return [
      { to: "/dashboard", label: "My Assignments" },
      { to: "/dashboard/status", label: "Status Updates" },
    ];
  }
  return [
    { to: "/dashboard", label: "My Issues" },
    { to: "/dashboard/create", label: "Report Issue" },
  ];
};

export default function DashboardLayout() {
  const { user } = useAuth();
  const links = linksByRole(user?.role);

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[240px_1fr]">
      <aside className="bg-neutral text-neutral-content p-4 space-y-2">
        <p className="text-xl font-bold mb-4">Dashboard</p>
        <nav className="flex flex-col gap-2">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `btn btn-sm justify-start ${isActive ? "btn-primary" : "btn-ghost text-neutral-content"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <section className="p-6 bg-base-100">
        <Outlet />
      </section>
      <Toaster position="top-right" />
    </div>
  );
}
