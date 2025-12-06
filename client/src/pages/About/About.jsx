export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-6">
      <h1 className="text-3xl font-bold">About CivicFix</h1>
      <p className="text-gray-600">
        CivicFix is a public infrastructure issue reporting system that connects citizens, staff, and admins to resolve city problems faster. Our goal is transparency, accountability, and measurable service delivery improvements.
      </p>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-base-200 rounded">
          <p className="font-semibold">Transparent</p>
          <p className="text-gray-600">Track every update with a clear, read-only timeline.</p>
        </div>
        <div className="p-4 bg-base-200 rounded">
          <p className="font-semibold">Responsive</p>
          <p className="text-gray-600">Priority support for premium users and boosted issues.</p>
        </div>
        <div className="p-4 bg-base-200 rounded">
          <p className="font-semibold">Collaborative</p>
          <p className="text-gray-600">Citizens, staff, and admins work together to close issues.</p>
        </div>
      </div>
    </div>
  );
}
