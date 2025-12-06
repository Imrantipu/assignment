import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../api";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Signup() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (payload) => {
      const res = await api.post("/auth/signup", payload);
      return res.data.user;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["auth", "me"]);
      toast.success("Account created");
      navigate("/");
    },
    onError: (err) => toast.error(err.message),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const payload = {
      name: form.get("name"),
      email: form.get("email"),
      password: form.get("password"),
    };
    mutation.mutate(payload);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="card bg-base-100 w-full max-w-md shadow">
        <div className="card-body space-y-4">
          <h2 className="text-2xl font-bold">Sign Up</h2>
          <form className="space-y-3" onSubmit={handleSubmit}>
            <input name="name" className="input input-bordered w-full" placeholder="Full name" required />
            <input name="email" type="email" className="input input-bordered w-full" placeholder="Email" required />
            <input name="password" type="password" className="input input-bordered w-full" placeholder="Password (min 6 chars)" required />
            <button className="btn btn-primary w-full" type="submit" disabled={mutation.isLoading}>
              Create account
            </button>
          </form>
          <p className="text-sm text-gray-600">
            Already have an account? <Link className="link" to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
