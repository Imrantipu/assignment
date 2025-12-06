import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function CreateIssue() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (payload) => {
      const res = await api.post("/issues", payload);
      return res.data.data;
    },
    onSuccess: () => {
      toast.success("Issue reported");
      queryClient.invalidateQueries(["issues"]);
      navigate("/dashboard/my-issues");
    },
    onError: (err) => toast.error(err.message),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const payload = {
      title: form.get("title"),
      description: form.get("description"),
      category: form.get("category"),
      priority: form.get("priority"),
      location: { address: form.get("location") },
      photos: [form.get("photo")].filter(Boolean),
    };
    mutation.mutate(payload);
  };

  return (
    <div className="max-w-3xl">
      <h2 className="text-2xl font-bold mb-4">Report an Issue</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input name="title" className="input input-bordered w-full" placeholder="Title" required />
        <textarea name="description" className="textarea textarea-bordered w-full" placeholder="Describe the issue" required />
        <div className="grid md:grid-cols-3 gap-3">
          <select name="category" className="select select-bordered" required>
            <option value="">Select category</option>
            <option value="streetlight">Streetlight</option>
            <option value="pothole">Pothole</option>
            <option value="water">Water</option>
            <option value="garbage">Garbage</option>
            <option value="footpath">Footpath</option>
            <option value="other">Other</option>
          </select>
          <select name="priority" className="select select-bordered" defaultValue="normal">
            <option value="normal">Normal</option>
            <option value="high">High</option>
          </select>
          <input name="location" className="input input-bordered" placeholder="Location/address" />
        </div>
        <input name="photo" className="input input-bordered w-full" placeholder="Photo URL" />
        <button type="submit" className="btn btn-primary" disabled={mutation.isLoading}>
          Submit
        </button>
      </form>
    </div>
  );
}
