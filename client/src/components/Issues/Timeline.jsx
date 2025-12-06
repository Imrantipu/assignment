const statusBadge = {
  pending: "badge-warning",
  "in-progress": "badge-info",
  resolved: "badge-success",
  closed: "badge-neutral",
};

export default function Timeline({ entries }) {
  if (!entries || entries.length === 0) {
    return <p className="text-sm text-gray-500">No timeline entries yet.</p>;
  }

  return (
    <div className="space-y-4">
      {entries.map((item) => (
        <div key={item._id} className="flex gap-3 items-start">
          <div className="mt-1">
            <div className={`badge ${statusBadge[item.status] || "badge-ghost"}`}>{item.status}</div>
          </div>
          <div>
            <p className="font-semibold">{item.message}</p>
            <p className="text-sm text-gray-500">
              By {item.updatedBy?.user?.name || item.updatedBy?.role} • {new Date(item.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
