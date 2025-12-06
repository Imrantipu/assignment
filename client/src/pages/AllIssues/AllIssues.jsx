import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../../api";
import IssueCard from "../../components/Issues/IssueCard";
import Filters from "../../components/Issues/Filters";
import Spinner from "../../components/Shared/Spinner";
import toast from "react-hot-toast";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function AllIssues() {
  const [filters, setFilters] = useState({ search: "", category: "", status: "", priority: "" });
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["issues", filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
      const res = await api.get(`/issues?${params.toString()}`);
      return res.data.data || [];
    },
  });

  const upvoteMutation = useMutation({
    mutationFn: async (issueId) => {
      const res = await api.post(`/issues/${issueId}/upvote`);
      return { issueId, upvoteCount: res.data.upvoteCount };
    },
    onSuccess: ({ issueId, upvoteCount }) => {
      queryClient.setQueryData(["issues", filters], (old) => {
        if (!old) return old;
        return old.map((issue) => (issue._id === issueId ? { ...issue, upvoteCount } : issue));
      });
      toast.success("Upvoted");
    },
    onError: (err) => toast.error(err.message),
  });

  const handleUpvote = (issue) => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (issue.createdBy?._id === user.id) {
      toast.error("You cannot upvote your own issue");
      return;
    }
    upvoteMutation.mutate(issue._id);
  };

  if (isLoading) return <Spinner />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">All Issues</h1>
          <p className="text-gray-600">Filter, search, upvote, and explore public infrastructure issues.</p>
        </div>
      </div>

      <Filters filters={filters} onChange={setFilters} />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {(data || []).map((issue) => (
          <IssueCard
            key={issue._id}
            issue={issue}
            onUpvote={() => handleUpvote(issue)}
            upvoteLoading={upvoteMutation.isLoading}
          />
        ))}
      </div>
    </div>
  );
}
