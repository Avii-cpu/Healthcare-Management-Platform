export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-blue-500 hover:shadow-lg transition">
          <h3 className="text-gray-500 text-sm font-medium">Text Analyses</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">12</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-green-500 hover:shadow-lg transition">
          <h3 className="text-gray-500 text-sm font-medium">Prescriptions OCR</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">5</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-purple-500 hover:shadow-lg transition">
          <h3 className="text-gray-500 text-sm font-medium">Chat Sessions</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">8</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-yellow-500 hover:shadow-lg transition">
          <h3 className="text-gray-500 text-sm font-medium">Active Regions</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">3</p>
        </div>
      </div>
    </div>
  );
}
