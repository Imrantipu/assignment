import { useParams, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../../api";
import Spinner from "../../components/Shared/Spinner";
import Timeline from "../../components/Issues/Timeline";
import { useAuth } from "../../hooks/useAuth";
import toast from "react-hot-toast";
import { useState, useMemo } from "react";

export default function IssueDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const { data, isLoading } = useQuery({
    queryKey: ["issue", id],
    queryFn: async () => {
      const res = await api.get(`/issues/${id}`);
      return res.data.data;
    },
  });

  const { data: timeline } = useQuery({
    queryKey: ["issue", id, "timeline"],
    queryFn: async () => {
      const res = await api.get(`/issues/${id}/timeline`);
      return res.data.data || [];
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await api.patch(`/issues/${id}`, payload);
      return res.data.data;
    },
    onSuccess: (updated) => {
      queryClient.setQueryData(["issue", id], updated);
      toast.success("Issue updated");
      setIsEditing(false);
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      await api.delete(`/issues/${id}`);
    },
    onSuccess: () => {
      toast.success("Issue deleted");
      navigate("/dashboard/my-issues");
    },
    onError: (err) => toast.error(err.message),
  });

  const boostMutation = useMutation({
    mutationFn: async () => {
      const res = await api.post(`/issues/${id}/boost`);
      return res.data.data;
    },
    onSuccess: (updated) => {
      queryClient.setQueryData(["issue", id], updated);
      toast.success("Priority boosted");
    },
    onError: (err) => toast.error(err.message),
  });

  const statusBadge = useMemo(
    () => ({
      pending: "badge-warning",
      "in-progress": "badge-info",
      resolved: "badge-success",
      closed: "badge-neutral",
    }),
    []
  );

  if (isLoading || !data) return <Spinner />;

  const canEdit = user?.id === data.createdBy?._id && data.status === "pending";
  const canDelete = user?.id === data.createdBy?._id;
  const canBoost = user?.id === data.createdBy?._id && data.priority !== "high";

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const payload = {
      title: form.get("title"),
      description: form.get("description"),
      category: form.get("category"),
      location: { address: form.get("location") },
      photos: [form.get("photo")].filter(Boolean),
    };
    updateMutation.mutate(payload);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className={`badge ${statusBadge[data.status] || "badge-ghost"}`}>{data.status}</p>
          <h1 className="text-3xl font-bold mt-2">{data.title}</h1>
          <p className="text-gray-600">{data.description}</p>
          <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
            <span className={`badge ${data.priority === "high" ? "badge-error" : "badge-outline"}`}>
              {data.priority === "high" ? "High priority" : "Normal priority"}
            </span>
            <span className="badge badge-outline">{data.category}</span>
          </div>
        </div>
        <div className="flex gap-2">
          {canBoost && (
            <button className="btn btn-sm btn-warning" onClick={() => boostMutation.mutate()} disabled={boostMutation.isLoading}>
              Boost (100tk)
            </button>
          )}
          {canEdit && (
            <button className="btn btn-sm" onClick={() => setIsEditing((v) => !v)}>
              {isEditing ? "Cancel" : "Edit"}
            </button>
          )}
          {canDelete && (
            <button className="btn btn-sm btn-error" onClick={() => deleteMutation.mutate()} disabled={deleteMutation.isLoading}>
              Delete
            </button>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <img
            src={data.photos?.[0] || "https://images.unsplash.com/photo-1506377872008-6645d9d29ef6?auto=format&fit=crop&w=900&q=60"}
            alt={data.title}
            className="w-full h-64 object-cover rounded"
          />
          <div className="p-4 bg-base-200 rounded">
            <p className="font-semibold">Location</p>
            <p className="text-gray-600">{data.location?.address || "Not provided"}</p>
          </div>
          {data.assignedTo && (
            <div className="p-4 bg-base-200 rounded">
              <p className="font-semibold">Assigned Staff</p>
              <p className="text-gray-600">{data.assignedTo.name}</p>
            </div>
          )}
        </div>
        <div className="space-y-4">
          <div className="card bg-base-100 shadow">
            <div className="card-body">
              <h3 className="card-title">Timeline</h3>
              <Timeline entries={timeline || []} />
            </div>
          </div>
          {isEditing && (
            <div className="card bg-base-100 shadow">
              <div className="card-body">
                <h3 className="card-title">Edit Issue</h3>
                <form className="space-y-3" onSubmit={handleSubmit}>
                  <input name="title" defaultValue={data.title} className="input input-bordered w-full" required />
                  <textarea
                    name="description"
                    defaultValue={data.description}
                    className="textarea textarea-bordered w-full"
                    required
                  />
                  <input name="category" defaultValue={data.category} className="input input-bordered w-full" required />
                  <input name="location" defaultValue={data.location?.address} className="input input-bordered w-full" placeholder="Location" />
                  <input name="photo" defaultValue={data.photos?.[0]} className="input input-bordered w-full" placeholder="Photo URL" />
                  <button className="btn btn-primary" type="submit" disabled={updateMutation.isLoading}>
                    Save Changes
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
