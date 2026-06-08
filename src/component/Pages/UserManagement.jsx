import { useState } from "react";
import { Search, Plus, Pencil, Trash2 } from "lucide-react";
import UserModal from "../UserModal";

export default function UserManagement() {
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "WAITER",
    status: "Active",
  });

  const [users, setUsers] = useState([
    { id: 1, name: "Admin User", email: "admin@gmail.com", role: "ADMIN", status: "Active" },
    { id: 2, name: "Chef User", email: "chef@gmail.com", role: "CHEF", status: "Active" },
    { id: 3, name: "Cashier User", email: "cashier@gmail.com", role: "CASHIER", status: "Inactive" },
    { id: 4, name: "Waiter User", email: "waiter@gmail.com", role: "WAITER", status: "Active" },
    { id: 5, name: "Manager User", email: "manager@gmail.com", role: "MANAGER", status: "Active" },
    { id: 6, name: "Kitchen User", email: "kitchen@gmail.com", role: "CHEF", status: "Active" },
  ]);

  const getRoleColor = (role) => {
    switch (role) {
      case "ADMIN": return "bg-red-100 text-red-700";
      case "MANAGER": return "bg-purple-100 text-purple-700";
      case "CHEF": return "bg-orange-100 text-orange-700";
      case "WAITER": return "bg-blue-100 text-blue-700";
      case "CASHIER": return "bg-green-100 text-green-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddUser = () => {
    setIsEdit(false);
    setFormData({ name: "", email: "", password: "", role: "WAITER", status: "Active" });
    setShowModal(true);
  };

  const handleEditUser = (user) => {
    setIsEdit(true);
    setFormData({ id: user.id, name: user.name, email: user.email, password: "", role: user.role, status: user.status });
    setShowModal(true);
  };

  const handleDeleteUser = (id) => {
    if (window.confirm("Delete this user?")) setUsers(users.filter(user => user.id !== id));
  };

  const handleSaveUser = () => {
    if (isEdit) {
      setUsers(users.map(user => user.id === formData.id ? { ...user, name: formData.name, email: formData.email, role: formData.role, status: formData.status } : user));
    } else {
      const newUser = { id: Date.now(), name: formData.name, email: formData.email, role: formData.role, status: formData.status };
      setUsers([...users, newUser]);
    }
    setShowModal(false);
  };

  const totalAdmins = users.filter(u => u.role === "ADMIN").length;
  const totalChefs = users.filter(u => u.role === "CHEF").length;
  const activeUsers = users.filter(u => u.status === "Active").length;

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-800">User Management</h1>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/30 focus:border-green-500 outline-none bg-white"
            />
          </div>
          <button onClick={handleAddUser} className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition">
            <Plus size={18} /> Add User
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm">Total Users</h3>
          <p className="text-3xl font-bold mt-1">{users.length}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm">Admins</h3>
          <p className="text-3xl font-bold text-red-600 mt-1">{totalAdmins}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm">Chefs</h3>
          <p className="text-3xl font-bold text-orange-600 mt-1">{totalChefs}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm">Active Users</h3>
          <p className="text-3xl font-bold text-green-600 mt-1">{activeUsers}</p>
        </div>
      </div>

      {/* Modern Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">User</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Email</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Role</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-400">No users found</td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center text-green-700 font-medium">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-medium text-gray-800">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleColor(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${user.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleEditUser(user)} className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition">
                          <Pencil size={16} />
                        </button>
                        <button onClick={() => handleDeleteUser(user.id)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <UserModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        isEdit={isEdit}
        formData={formData}
        setFormData={setFormData}
        onSave={handleSaveUser}
      />
    </div>
  );
}