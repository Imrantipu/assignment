import { useAuth } from "../../hooks/useAuth";

export default function DashboardHome() {
  const { user } = useAuth();
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Welcome back, {user?.name}</h1>
      <p className="text-gray-600">Use the sidebar to manage your issues and assignments.</p>
    </div>
  );
}
