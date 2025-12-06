import { useQuery } from "@tanstack/react-query";
import { api } from "../../api";
import IssueCard from "../../components/Issues/IssueCard";
import { Link } from "react-router-dom";

const features = [
  "Report issues with photos and location",
  "Real-time status tracking with timeline",
  "Upvote to show public importance",
  "Boost priority for urgent fixes",
  "Role-based dashboards for admin/staff",
  "Premium citizens get priority support",
  "Responsive design across devices",
  "Sweet alerts for all actions",
  "Secure auth with persistence",
  "Data fetching via TanStack Query",
];

export default function Home() {
  const { data } = useQuery({
    queryKey: ["issues", "latest", "resolved"],
    queryFn: async () => {
      const res = await api.get("/issues/latest/resolved");
      return res.data.data || [];
    },
  });

  return (
    <div className="space-y-16">
      <section className="hero min-h-[60vh] bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
        <div className="hero-content flex-col lg:flex-row-reverse gap-10">
          <img
            src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=80"
            className="max-w-xl rounded-lg shadow-2xl"
            alt="city"
          />
          <div>
            <h1 className="text-5xl font-bold">Report. Track. Resolve.</h1>
            <p className="py-6 text-lg">
              CivicFix lets citizens report public infrastructure issues, while admins and staff manage, verify, and resolve them with full transparency.
            </p>
            <div className="flex gap-3">
              <Link to="/signup" className="btn btn-primary">Get Started</Link>
              <Link to="/all-issues" className="btn btn-outline text-white border-white">View Issues</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Latest Resolved Issues</h2>
          <Link to="/all-issues" className="btn btn-sm btn-outline">See all</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(data || []).map((issue) => (
            <IssueCard key={issue._id} issue={issue} />
          ))}
        </div>
      </section>

      <section className="bg-base-200 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Why CivicFix</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((item) => (
              <div key={item} className="card bg-base-100 shadow-sm">
                <div className="card-body">
                  <h3 className="font-semibold">{item}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6">How it works</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: "Report", desc: "Submit issue details, photos, and location in seconds." },
            { title: "Assign", desc: "Admins assign staff; premium citizens get priority." },
            { title: "Resolve", desc: "Track updates through pending → in-progress → resolved → closed." },
          ].map((item) => (
            <div key={item.title} className="card bg-base-100 shadow">
              <div className="card-body">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-neutral text-neutral-content py-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">Priority Support for Premium Citizens</h2>
            <p className="max-w-xl">Boost visibility and faster routing with premium support. Upvote and prioritize the issues that matter to your community.</p>
          </div>
          <Link to="/pricing" className="btn btn-primary">See Premium</Link>
        </div>
      </section>
    </div>
  );
}
