import { useAuth } from "../../../hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../api";
import Spinner from "../../../components/Shared/Spinner";
import IssueCard from "../../../components/Issues/IssueCard";

export default function AssignedIssues() {
  const { user } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ["issues", { assignedTo: user?.id }],
    queryFn: async () => {
      const res = await api.get(`/issues?assignedTo=${user.id}`);
      return res.data.data || [];
    },
    enabled: Boolean(user?.id),
  });

  if (isLoading) return <Spinner />;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">My Assignments</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {(data || []).map((issue) => (
          <IssueCard key={issue._id} issue={issue} />
        ))}
      </div>
    </div>
  );
}
