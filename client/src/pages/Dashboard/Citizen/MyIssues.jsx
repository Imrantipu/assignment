import { useAuth } from "../../../hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../api";
import Spinner from "../../../components/Shared/Spinner";
import IssueCard from "../../../components/Issues/IssueCard";
import { Link } from "react-router-dom";

export default function MyIssues() {
  const { user } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ["issues", { createdBy: user?.id }],
    queryFn: async () => {
      const res = await api.get(`/issues?createdBy=${user.id}`);
      return res.data.data || [];
    },
    enabled: Boolean(user?.id),
  });

  if (isLoading) return <Spinner />;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">My Issues</h2>
        <Link to="/dashboard/create" className="btn btn-primary btn-sm">Report new issue</Link>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {(data || []).map((issue) => (
          <IssueCard key={issue._id} issue={issue} />
        ))}
      </div>
    </div>
  );
}
