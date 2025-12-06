export default function Filters({ filters, onChange }) {
  const handleChange = (e) => {
    onChange({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <input
        type="text"
        name="search"
        placeholder="Search issues"
        className="input input-bordered"
        value={filters.search}
        onChange={handleChange}
      />
      <select
        name="category"
        className="select select-bordered"
        value={filters.category}
        onChange={handleChange}
      >
        <option value="">All Categories</option>
        <option value="streetlight">Streetlight</option>
        <option value="pothole">Pothole</option>
        <option value="water">Water</option>
        <option value="garbage">Garbage</option>
        <option value="footpath">Footpath</option>
        <option value="other">Other</option>
      </select>
      <select
        name="status"
        className="select select-bordered"
        value={filters.status}
        onChange={handleChange}
      >
        <option value="">All Status</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In-Progress</option>
        <option value="resolved">Resolved</option>
        <option value="closed">Closed</option>
      </select>
      <select
        name="priority"
        className="select select-bordered"
        value={filters.priority}
        onChange={handleChange}
      >
        <option value="">All Priority</option>
        <option value="high">High</option>
        <option value="normal">Normal</option>
      </select>
    </div>
  );
}
