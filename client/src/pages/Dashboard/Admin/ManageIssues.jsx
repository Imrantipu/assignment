import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../api";
import Spinner from "../../../components/Shared/Spinner";
import toast from "react-hot-toast";

export default function ManageIssues() {
  const [selected, setSelected] = useState({});
  const queryClient = useQueryClient();

  const { data: issues, isLoading } = useQuery({
    queryKey: ["issues", "admin"],
    queryFn: async () => {
      const res = await api.get("/issues");
      return res.data.data || [];
    },
  });

  const { data: staff } = useQuery({
    queryKey: ["staff"],
    queryFn: async () => {
      const res = await api.get("/users/staff");
      return res.data.data || [];
    },
  });

  const assignMutation = useMutation({
    mutationFn: async ({ issueId, staffId }) => {
      const res = await api.post(`/issues/${issueId}/assign`, { staffId });
      return res.data.data;
    },
    onSuccess: () => {
      toast.success("Staff assigned");
      queryClient.invalidateQueries(["issues", "admin"]);
    },
    onError: (err) => toast.error(err.message),
  });

  const statusMutation = useMutation({
    mutationFn: async ({ issueId, status }) => {
      const res = await api.post(`/issues/${issueId}/status`, { status, message: `Status set to ${status}` });
      return res.data.data;
    },
    onSuccess: () => {
      toast.success("Status updated");
      queryClient.invalidateQueries(["issues", "admin"]);
    },
    onError: (err) => toast.error(err.message),
  });

  useEffect(() => {
    if (issues) {
      const defaults = {};
      issues.forEach((issue) => {
        defaults[issue._id] = { staffId: issue.assignedTo?._id || "", status: issue.status };
      });
      setSelected(defaults);
    }
  }, [issues]);

  if (isLoading) return <Spinner />;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Manage Issues</h2>
      <div className="space-y-4">
        {(issues || []).map((issue) => (
          <div key={issue._id} className="card bg-base-100 shadow">
            <div className="card-body">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{issue.category}</p>
                  <h3 className="text-xl font-semibold">{issue.title}</h3>
                  <p className="text-gray-600 line-clamp-2">{issue.description}</p>
                </div>
                <div className="flex flex-col gap-2 w-full max-w-xs">
                  <select
                    className="select select-bordered"
                    value={selected[issue._id]?.staffId || ""}
                    onChange={(e) =>
                      setSelected((prev) => ({
                        ...prev,
                        [issue._id]: { ...(prev[issue._id] || {}), staffId: e.target.value },
                      }))
                    }
                  >
                    <option value="">Assign staff</option>
                    {(staff || []).map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <button
                    className="btn btn-sm"
                    onClick={() => assignMutation.mutate({ issueId: issue._id, staffId: selected[issue._id]?.staffId })}
                    disabled={!selected[issue._id]?.staffId || assignMutation.isLoading}
                  >
                    Assign
                  </button>
                  <select
                    className="select select-bordered"
                    value={selected[issue._id]?.status || issue.status}
                    onChange={(e) =>
                      setSelected((prev) => ({
                        ...prev,
                        [issue._id]: { ...(prev[issue._id] || {}), status: e.target.value },
                      }))
                    }
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In-Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => statusMutation.mutate({ issueId: issue._id, status: selected[issue._id]?.status || issue.status })}
                    disabled={statusMutation.isLoading}
                  >
                    Update Status
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
