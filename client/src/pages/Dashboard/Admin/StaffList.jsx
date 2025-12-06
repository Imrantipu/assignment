import { useQuery } from "@tanstack/react-query";
import { api } from "../../../api";
import Spinner from "../../../components/Shared/Spinner";

export default function StaffList() {
  const { data, isLoading } = useQuery({
    queryKey: ["staff"],
    queryFn: async () => {
      const res = await api.get("/users/staff");
      return res.data.data || [];
    },
  });

  if (isLoading) return <Spinner />;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Staff Members</h2>
      <div className="grid md:grid-cols-2 gap-3">
        {(data || []).map((staff) => (
          <div key={staff._id} className="p-4 border rounded">
            <p className="font-semibold">{staff.name}</p>
            <p className="text-gray-600 text-sm">{staff.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
