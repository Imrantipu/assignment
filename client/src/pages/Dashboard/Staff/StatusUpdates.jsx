import { useAuth } from "../../../hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../api";
import toast from "react-hot-toast";
import Spinner from "../../../components/Shared/Spinner";
import { useState } from "react";

export default function StatusUpdates() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [messages, setMessages] = useState({});

  const { data, isLoading } = useQuery({
    queryKey: ["issues", { assignedTo: user?.id, view: "status" }],
    queryFn: async () => {
      const res = await api.get(`/issues?assignedTo=${user.id}`);
      return res.data.data || [];
    },
    enabled: Boolean(user?.id),
  });

  const mutation = useMutation({
    mutationFn: async ({ issueId, status, message }) => {
      const res = await api.post(`/issues/${issueId}/status`, { status, message });
      return res.data.data;
    },
    onSuccess: () => {
      toast.success("Status updated");
      queryClient.invalidateQueries(["issues", { assignedTo: user?.id, view: "status" }]);
    },
    onError: (err) => toast.error(err.message),
  });

  if (isLoading) return <Spinner />;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Update Status</h2>
      <div className="space-y-4">
        {(data || []).map((issue) => (
          <div key={issue._id} className="p-4 border rounded space-y-3">
            <div>
              <p className="text-sm text-gray-500">{issue.category}</p>
              <h3 className="text-lg font-semibold">{issue.title}</h3>
              <p className="text-gray-600">{issue.description}</p>
            </div>
            <div className="flex flex-col md:flex-row gap-3">
              <select
                className="select select-bordered"
                defaultValue={issue.status}
                onChange={(e) =>
                  setMessages((prev) => ({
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
              <input
                className="input input-bordered flex-1"
                placeholder="Update message"
                onChange={(e) =>
                  setMessages((prev) => ({
                    ...prev,
                    [issue._id]: { ...(prev[issue._id] || {}), message: e.target.value },
                  }))
                }
              />
              <button
                className="btn btn-primary"
                onClick={() =>
                  mutation.mutate({
                    issueId: issue._id,
                    status: messages[issue._id]?.status || issue.status,
                    message: messages[issue._id]?.message || `Status set to ${messages[issue._id]?.status || issue.status}`,
                  })
                }
                disabled={mutation.isLoading}
              >
                Save
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
