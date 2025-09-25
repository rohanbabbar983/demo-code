import Link from "next/link";
import { Users, FileText, BarChart3, Settings } from "lucide-react";

export default function DashboardPage() {
  const metrics = [
    {
      title: "Total Users",
      value: "1,245",
      icon: <Users className="w-6 h-6 text-blue-600" />,
      link: "/admin/users",
      action: "Manage Users",
    },
    {
      title: "Total Posts",
      value: "587",
      icon: <FileText className="w-6 h-6 text-green-600" />,
      link: "/admin/posts",
      action: "Manage Posts",
    },
    {
      title: "Active Sessions",
      value: "321",
      icon: <BarChart3 className="w-6 h-6 text-purple-600" />,
      link: "/admin/sessions",
      action: "View Analytics",
    },
    {
      title: "Settings",
      value: "-",
      icon: <Settings className="w-6 h-6 text-gray-600" />,
      link: "/admin/settings",
      action: "Configure",
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <p className="text-gray-600 mb-8">
        Here’s a quick overview of your platform’s activity.
      </p>

      {/* Grid of cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <div
            key={metric.title}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition p-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-gray-500 text-sm font-medium">{metric.title}</h2>
                <p className="text-2xl font-bold mt-1">{metric.value}</p>
              </div>
              <div className="bg-gray-100 p-3 rounded-xl">{metric.icon}</div>
            </div>

            <Link
              href={metric.link}
              className="mt-4 text-sm font-medium text-blue-600 hover:underline"
            >
              {metric.action} →
            </Link>
          </div>
        ))}
      </div>

      {/* Example placeholder for charts or tables */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li>👤 New user <b>John Doe</b> registered</li>
            <li>📝 Post <b>“Next.js Guide”</b> published</li>
            <li>⚙️ Settings updated by Admin</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Stats (This Month)</h3>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">New Users</p>
              <p className="text-lg font-bold">57</p>
            </div>
            <div className="bg-green-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">New Posts</p>
              <p className="text-lg font-bold">12</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">Bounce Rate</p>
              <p className="text-lg font-bold">28%</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">Avg. Session</p>
              <p className="text-lg font-bold">3m 42s</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
