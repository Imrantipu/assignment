import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../api";
import { useLocation, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const redirectTo = location.state?.from?.pathname || "/";

  const mutation = useMutation({
    mutationFn: async (payload) => {
      const res = await api.post("/auth/login", payload);
      return res.data.user;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["auth", "me"]);
      toast.success("Logged in");
      navigate(redirectTo, { replace: true });
    },
    onError: (err) => toast.error(err.message),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const payload = {
      email: form.get("email"),
      password: form.get("password"),
    };
    mutation.mutate(payload);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="card bg-base-100 w-full max-w-md shadow">
        <div className="card-body space-y-4">
          <h2 className="text-2xl font-bold">Login</h2>
          <form className="space-y-3" onSubmit={handleSubmit}>
            <input name="email" type="email" className="input input-bordered w-full" placeholder="Email" required />
            <input name="password" type="password" className="input input-bordered w-full" placeholder="Password" required />
            <button className="btn btn-primary w-full" type="submit" disabled={mutation.isLoading}>
              Login
            </button>
          </form>
          <p className="text-sm text-gray-600">
            Don't have an account? <Link className="link" to="/signup">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
