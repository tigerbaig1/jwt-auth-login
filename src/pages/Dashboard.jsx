import { users as staticUsers } from "../data/user";
import { removeToken } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  // Static users + localstorage wale naye registered users dono ko mila lo
  const dynamicUsers = JSON.parse(localStorage.getItem("registered_users") || "[]");
  const allUsers = [...staticUsers, ...dynamicUsers];

  const logout = () => {
    removeToken();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-400">
      <header className="bg-gray shadow-md p-4 flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-gray-200">Welcome User !</h1>
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow-md transition-transform transform hover:-translate-y-1"
        >
          Logout
        </button>
      </header>

      <main className="p-6 max-w-7xl mx-auto">
        <h2 className="text-xl font-semibold mb-6 text-gray-200">All Users</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allUsers.map((user) => (
            <div
              key={user.id}
              className="bg-white/40 backdrop-blur-md rounded-xl shadow-lg p-10 hover:shadow-2xl transition-shadow transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800">{user.name}</h3>
                <span className="text-sm text-gray-500">{user.role}</span>
              </div>

              <div className="space-y-2 text-gray-600 text-sm">
                <p><b>Email:</b> {user.email}</p>
                <p><b>User ID:</b> {user.id}</p>
                <p><b>Joined:</b> {user.joined}</p>
                <p><b>Status:</b> {user.status}</p>
                <p><b>Language:</b> {user.language}</p>
              </div>

              <div className="mt-4">
                <b className="text-gray-700">Recent Activity:</b>
                <ul className="list-disc list-inside text-gray-600 text-sm mt-1">
                  {user.recentActivity.map((activity, index) => (
                    <li key={index}>{activity}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
