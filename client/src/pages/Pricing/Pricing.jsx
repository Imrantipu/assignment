import { Link } from "react-router-dom";

export default function Pricing() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center space-y-4">
        <p className="text-sm uppercase tracking-wide text-primary">Premium</p>
        <h1 className="text-4xl font-bold">Priority support for citizens who need faster responses</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Boost visibility, speed up assignment, and keep your issues at the top. Premium users get priority routing and highlighted badges.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card bg-base-100 shadow">
          <div className="card-body space-y-3">
            <h3 className="text-2xl font-bold">Standard</h3>
            <p className="text-gray-600">Report, track, upvote, and engage with the community.</p>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Report issues with photos and location</li>
              <li>Track status and timeline</li>
              <li>Upvote and comment (coming soon)</li>
            </ul>
            <div className="card-actions">
              <Link to="/signup" className="btn btn-outline">Get started</Link>
            </div>
          </div>
        </div>
        <div className="card bg-neutral text-neutral-content shadow-lg">
          <div className="card-body space-y-3">
            <h3 className="text-2xl font-bold">Premium</h3>
            <p className="opacity-80">Priority routing for premium citizens.</p>
            <ul className="list-disc list-inside space-y-1 opacity-90">
              <li>Priority support & faster assignment</li>
              <li>Boosted visibility on issues</li>
              <li>Premium badge on profile</li>
            </ul>
            <div className="card-actions">
              <Link to="/signup" className="btn btn-primary">Upgrade</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
