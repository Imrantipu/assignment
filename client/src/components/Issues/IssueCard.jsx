import { Link } from "react-router-dom";

const statusColor = {
  pending: "badge-warning",
  "in-progress": "badge-info",
  resolved: "badge-success",
  closed: "badge-neutral",
};

export default function IssueCard({ issue, onUpvote, upvoteLoading }) {
  const image = issue.photos?.[0] || "https://images.unsplash.com/photo-1506377872008-6645d9d29ef6?auto=format&fit=crop&w=600&q=60";
  return (
    <div className="card bg-base-100 shadow-md h-full">
      <figure className="h-40 overflow-hidden">
        <img src={image} alt={issue.title} className="w-full h-full object-cover" />
      </figure>
      <div className="card-body">
        <div className="flex items-center gap-2 text-sm">
          <span className={`badge ${statusColor[issue.status] || "badge-ghost"}`}>{issue.status}</span>
          <span className={`badge ${issue.priority === "high" ? "badge-error" : "badge-outline"}`}>
            {issue.priority === "high" ? "High" : "Normal"}
          </span>
        </div>
        <h3 className="card-title text-lg">{issue.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{issue.description}</p>
        <div className="text-sm text-gray-500">{issue.location?.address || "Location not provided"}</div>
        <div className="flex items-center justify-between mt-3">
          <button
            className="btn btn-sm btn-outline"
            onClick={onUpvote}
            disabled={!onUpvote || upvoteLoading}
          >
            👍 Upvote {issue.upvoteCount ?? 0}
          </button>
          <Link to={`/issue/${issue._id}`} className="btn btn-sm btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
