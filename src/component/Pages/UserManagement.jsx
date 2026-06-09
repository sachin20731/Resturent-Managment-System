
// import { useState, useEffect } from "react";
// import { Search, Plus, Pencil, Trash2, CheckCircle, XCircle } from "lucide-react";
// import UserModal from "../UserModal";
// import {
//   getUsers,
//   createUser,
//   updateUser,
//   deleteUser,
// } from "../../services/userServices.js";

// export default function UserManagement() {
//   const [showModal, setShowModal] = useState(false);
//   const [isEdit, setIsEdit] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);
  
//   // Success popup state
//   const [showSuccessPopup, setShowSuccessPopup] = useState(false);
//   const [successPopupMessage, setSuccessPopupMessage] = useState("");
  
//   // Error popup state
//   const [showErrorPopup, setShowErrorPopup] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "WAITER",
//     status: "Active",
//   });

//   // Load users from API on mount
//   useEffect(() => {
//     loadUsers();
//   }, []);

//   const loadUsers = async () => {
//     setLoading(true);
//     try {
//       const data = await getUsers();
//       const usersArray = Array.isArray(data) ? data : data?.data || [];
//       const mappedUsers = usersArray.map(user => ({
//         ...user,
//         id: user.id || user._id,
//       }));
//       setUsers(mappedUsers);
//     } catch (error) {
//       console.error(error);
//       setErrorMessage(error.response?.data?.message || "Failed to load users");
//       setShowErrorPopup(true);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getRoleColor = (role) => {
//     switch (role) {
//       case "ADMIN": return "bg-red-100 text-red-700";
//       case "KITCHEN_STAFF": return "bg-purple-100 text-purple-700";
//       case "SCREEN": return "bg-orange-100 text-orange-700";
//       case "WAITER": return "bg-blue-100 text-blue-700";
   
//       default: return "bg-gray-100 text-gray-700";
//     }
//   };

//   const filteredUsers = users.filter(user =>
//     user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     user.role?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleAddUser = () => {
//     setIsEdit(false);
//     setFormData({ name: "", email: "", password: "", role: "WAITER", status: "Active" });
//     setShowModal(true);
//   };

//   const handleEditUser = (user) => {
//     setIsEdit(true);
//     setFormData({
//       id: user.id,
//       name: user.name,
//       email: user.email,
//       password: "",
//       role: user.role,
//       status: user.status,
//     });
//     setShowModal(true);
//   };

//   const handleDeleteUser = async (id) => {
//     if (!window.confirm("Delete this user?")) return;
//     try {
//       await deleteUser(id);
//       setUsers(users.filter(user => user.id !== id));
//       setSuccessPopupMessage("User deleted successfully");
//       setShowSuccessPopup(true);
//     } catch (error) {
//       console.error(error);
//       setErrorMessage(error.response?.data?.message || "Failed to delete user");
//       setShowErrorPopup(true);
//     }
//   };

//   const handleSaveUser = async () => {
//     try {
//       if (isEdit) {
//         const updateData = {
//           name: formData.name,
//           email: formData.email,
//           role: formData.role,
//           status: formData.status,
//         };
//         if (formData.password) updateData.password = formData.password;
//         const updated = await updateUser(formData.id, updateData);
//         const mappedUpdated = { ...updated, id: updated.id || updated._id };
//         setUsers(users.map(u => (u.id === mappedUpdated.id ? mappedUpdated : u)));
//         setSuccessPopupMessage("User updated successfully");
//       } else {
//         const newUser = await createUser(formData);
//         const mappedNew = { ...newUser, id: newUser.id || newUser._id };
//         setUsers([...users, mappedNew]);
//         setSuccessPopupMessage("User created successfully");
//       }
//       setShowModal(false);
//       setFormData({ name: "", email: "", password: "", role: "WAITER", status: "Active" });
//       setShowSuccessPopup(true);
//     } catch (error) {
//       console.error(error);
//       setErrorMessage(error.response?.data?.message || "Failed to save user");
//       setShowErrorPopup(true);
//     }
//   };

//   const handleSuccessOk = () => {
//     setShowSuccessPopup(false);
//     window.location.reload();
//   };

//   const handleErrorOk = () => {
//     setShowErrorPopup(false);
//   };

//   const totalAdmins = users.filter(u => u.role === "ADMIN").length;
//   const totalChefs = users.filter(u => u.role === "CHEF").length;
//   const activeUsers = users.filter(u => u.status === "Active").length;

//   return (
//     <div className="p-6 space-y-6 bg-gray-50 min-h-screen relative">
//       {/* Centered Success Popup */}
//       {showSuccessPopup && (
//         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
//           <div className="bg-white w-80 max-w-sm rounded-2xl shadow-2xl p-6 text-center animate-in fade-in zoom-in">
//             <div className="animate-bounce-in">
//               <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
//             </div>
//             <h3 className="text-xl font-semibold text-gray-800 mb-3">
//               {successPopupMessage}
//             </h3>
//             <button
//               onClick={handleSuccessOk}
//               className="mt-2 w-full px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white font-medium rounded-xl transition shadow-sm"
//             >
//               OK
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Centered Error Popup */}
//       {showErrorPopup && (
//         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
//           <div className="bg-white w-80 max-w-sm rounded-2xl shadow-2xl p-6 text-center animate-in fade-in zoom-in">
//             <div className="animate-bounce-in">
//               <XCircle size={64} className="text-red-500 mx-auto mb-4" />
//             </div>
//             <h3 className="text-xl font-semibold text-gray-800 mb-3">
//               Error
//             </h3>
//             <p className="text-gray-600 mb-4">{errorMessage}</p>
//             <button
//               onClick={handleErrorOk}
//               className="mt-2 w-full px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition shadow-sm"
//             >
//               OK
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Header */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//         <h1 className="text-3xl font-bold text-gray-800">User Management</h1>
//         <div className="flex gap-3 w-full md:w-auto">
//           <div className="relative flex-1 md:w-80">
//             <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search by name, email or role..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/30 focus:border-green-500 outline-none bg-white"
//             />
//           </div>
//           <button onClick={handleAddUser} className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition">
//             <Plus size={18} /> Add User
//           </button>
//         </div>
//       </div>

//       {/* Summary Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         <div className="bg-gray-200  p-3 shadow-sm border border-gray-100">
//           <h3 className="text-gray-500 text-sm">Total Users</h3>
//           <p className="text-3xl font-bold mt-1">{users.length}</p>
//         </div>
//         <div className="bg-gray-200  p-3 shadow-sm border border-gray-100">
//           <h3 className="text-gray-500 text-sm">Admins</h3>
//           <p className="text-3xl font-bold text-red-600 mt-1">{totalAdmins}</p>
//         </div>
//         <div className="bg-gray-200  p-3 shadow-sm border border-gray-100">
//           <h3 className="text-gray-500 text-sm">Chefs</h3>
//           <p className="text-3xl font-bold text-orange-600 mt-1">{totalChefs}</p>
//         </div>
//         <div className="bg-gray-200  p-3 shadow-sm border border-gray-100">
//           <h3 className="text-gray-500 text-sm">Active Users</h3>
//           <p className="text-3xl font-bold text-green-600 mt-1">{activeUsers}</p>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="bg-white  shadow-sm border border-gray-300 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left">
//             <thead>
//               <tr className="border-b border-gray-100 bg-gray-50/50 ">
//                 <th className="px-6 py-4 text-sm font-semibold text-gray-600">User</th>
//                 <th className="px-6 py-4 text-sm font-semibold text-gray-600">Email</th>
//                 <th className="px-6 py-4 text-sm font-semibold text-gray-600">Role</th>
//                 <th className="px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
//                 <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading && filteredUsers.length === 0 ? (
//                 <tr><td colSpan="5" className="px-3 py-6 text-center text-gray-400">Loading...</td></tr>
//               ) : filteredUsers.length === 0 ? (
//                 <tr><td colSpan="5" className="px-3 py-6 text-center text-gray-400">No users found</td></tr>
//               ) : (
//                 filteredUsers.map((user) => (
//                   <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
//                     <td className="px-3 py-2">
//                       <div className="flex items-center gap-3">
                        
//                         <span className="font-medium text-gray-800">{user.name}</span>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 text-gray-600">{user.email}</td>
//                     <td className="px-6 py-4">
//                       <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleColor(user.role)}`}>
//                         {user.role}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className={`px-3 py-1 rounded-full text-xs font-semibold ${user.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
//                         {user.status}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 text-right">
//                       <div className="flex justify-end gap-2">
//                         <button onClick={() => handleEditUser(user)} className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition">
//                           <Pencil size={16} />
//                         </button>
//                         <button onClick={() => handleDeleteUser(user.id)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
//                           <Trash2 size={16} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       <UserModal
//         isOpen={showModal}
//         onClose={() => setShowModal(false)}
//         isEdit={isEdit}
//         formData={formData}
//         setFormData={setFormData}
//         onSave={handleSaveUser}
//       />

//       {/* Custom animations for popup */}
//       <style>{`
//         @keyframes fade-in {
//           from { opacity: 0; transform: scale(0.96); }
//           to { opacity: 1; transform: scale(1); }
//         }
//         .animate-in {
//           animation: fade-in 0.2s ease-out;
//         }
//         .zoom-in {
//           animation: zoom-in 0.2s ease-out;
//         }
//         @keyframes zoom-in {
//           from { transform: scale(0.95); opacity: 0; }
//           to { transform: scale(1); opacity: 1; }
//         }
//         @keyframes bounce-in {
//           0% { opacity: 0; transform: scale(0.3); }
//           50% { opacity: 1; transform: scale(1.2); }
//           100% { opacity: 1; transform: scale(1); }
//         }
//         .animate-bounce-in {
//           animation: bounce-in 0.5s ease-out;
//         }
//       `}</style>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { Search, Plus, Pencil, Trash2, CheckCircle, XCircle } from "lucide-react";
import UserModal from "../UserModal";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../../services/userServices.js";

export default function UserManagement() {
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Success popup state
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [successPopupMessage, setSuccessPopupMessage] = useState("");
  
  // Error popup state
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "WAITER",
    status: "Active",
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      const usersArray = Array.isArray(data) ? data : data?.data || [];
      const mappedUsers = usersArray.map(user => ({
        ...user,
        id: user.id || user._id,
      }));
      setUsers(mappedUsers);
    } catch (error) {
      console.error(error);
      setErrorMessage(error.response?.data?.message || "Failed to load users");
      setShowErrorPopup(true);
    } finally {
      setLoading(false);
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "ADMIN": return "bg-red-100 text-red-700";
      case "KITCHEN_STAFF": return "bg-purple-100 text-purple-700";
      case "SCREEN": return "bg-orange-100 text-orange-700";
      case "WAITER": return "bg-blue-100 text-blue-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const filteredUsers = users.filter(user =>
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddUser = () => {
    setIsEdit(false);
    setFormData({ name: "", email: "", password: "", role: "WAITER", status: "Active" });
    setShowModal(true);
  };

  const handleEditUser = (user) => {
    setIsEdit(true);
    setFormData({
      id: user.id,
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
      status: user.status,
    });
    setShowModal(true);
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await deleteUser(id);
      setUsers(users.filter(user => user.id !== id));
      setSuccessPopupMessage("User deleted successfully");
      setShowSuccessPopup(true);
    } catch (error) {
      console.error(error);
      setErrorMessage(error.response?.data?.message || "Failed to delete user");
      setShowErrorPopup(true);
    }
  };

  const handleSaveUser = async () => {
    try {
      if (isEdit) {
        const updateData = {
          name: formData.name,
          email: formData.email,
          role: formData.role,
          status: formData.status,
        };
        if (formData.password) updateData.password = formData.password;
        const updated = await updateUser(formData.id, updateData);
        const mappedUpdated = { ...updated, id: updated.id || updated._id };
        setUsers(users.map(u => (u.id === mappedUpdated.id ? mappedUpdated : u)));
        setSuccessPopupMessage("User updated successfully");
      } else {
        const newUser = await createUser(formData);
        const mappedNew = { ...newUser, id: newUser.id || newUser._id };
        setUsers([...users, mappedNew]);
        setSuccessPopupMessage("User created successfully");
      }
      setShowModal(false);
      setFormData({ name: "", email: "", password: "", role: "WAITER", status: "Active" });
      setShowSuccessPopup(true);
    } catch (error) {
      console.error(error);
      setErrorMessage(error.response?.data?.message || "Failed to save user");
      setShowErrorPopup(true);
    }
  };

  const handleSuccessOk = () => {
    setShowSuccessPopup(false);
    window.location.reload();
  };

  const handleErrorOk = () => {
    setShowErrorPopup(false);
  };

  const totalAdmins = users.filter(u => u.role === "ADMIN").length;
  const totalChefs = users.filter(u => u.role === "KITCHEN_STAFF").length;
  const activeUsers = users.filter(u => u.status === "Active").length;

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen relative">
      {/* Centered Success Popup */}
      {showSuccessPopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white w-80 max-w-sm rounded-2xl shadow-2xl p-6 text-center animate-in fade-in zoom-in">
            <div className="animate-bounce-in">
              <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              {successPopupMessage}
            </h3>
            <button
              onClick={handleSuccessOk}
              className="mt-2 w-full px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white font-medium rounded-xl transition shadow-sm"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Centered Error Popup */}
      {showErrorPopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white w-80 max-w-sm rounded-2xl shadow-2xl p-6 text-center animate-in fade-in zoom-in">
            <div className="animate-bounce-in">
              <XCircle size={64} className="text-red-500 mx-auto mb-4" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Error
            </h3>
            <p className="text-gray-600 mb-4">{errorMessage}</p>
            <button
              onClick={handleErrorOk}
              className="mt-2 w-full px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition shadow-sm"
            >
              OK
            </button>
          </div>
        </div>
      )}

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
        <div className="bg-white p-5 shadow-sm border border-gray-200 rounded-xl">
          <h3 className="text-gray-500 text-sm">Total Users</h3>
          <p className="text-3xl font-bold mt-1">{users.length}</p>
        </div>
        <div className="bg-white p-5 shadow-sm border border-gray-200 rounded-xl">
          <h3 className="text-gray-500 text-sm">Admins</h3>
          <p className="text-3xl font-bold text-red-600 mt-1">{totalAdmins}</p>
        </div>
        <div className="bg-white p-5 shadow-sm border border-gray-200 rounded-xl">
          <h3 className="text-gray-500 text-sm">Kitchen Staff</h3>
          <p className="text-3xl font-bold text-purple-600 mt-1">{totalChefs}</p>
        </div>
        <div className="bg-white p-5 shadow-sm border border-gray-200 rounded-xl">
          <h3 className="text-gray-500 text-sm">Active Users</h3>
          <p className="text-3xl font-bold text-green-600 mt-1">{activeUsers}</p>
        </div>
      </div>

      {/* Table - smaller text, compact padding */}
      <div className="bg-white shadow-sm border border-gray-300 overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-gray-100 text-xs">
            <tr>
              <th className="px-2 py-2 font-semibold text-gray-700 border border-gray-300 text-center">#</th>
              <th className="px-2 py-2 font-semibold text-gray-700 border border-gray-300 text-center">User</th>
              <th className="px-2 py-2 font-semibold text-gray-700 border border-gray-300 text-center">Email</th>
              <th className="px-2 py-2 font-semibold text-gray-700 border border-gray-300 text-center">Role</th>
              <th className="px-2 py-2 font-semibold text-gray-700 border border-gray-300 text-center">Status</th>
              <th className="px-2 py-2 font-semibold text-gray-700 border border-gray-300 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-2 py-4 text-center text-gray-400 border border-gray-300">
                  Loading...
                </td>
              </tr>
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-2 py-4 text-center text-gray-400 border border-gray-300">
                  No users found
                </td>
              </tr>
            ) : (
              filteredUsers.map((user, index) => (
                <tr key={user.id} className="hover:bg-gray-50 transition">
                  <td className="px-2 py-2 border border-gray-300 text-center text-gray-700 text-xs">
                    {index + 1}
                  </td>
                  <td className="px-2 py-2 border border-gray-300">
                    <div className="flex items-left gap-1.5">
                      <span className="font-medium text-gray-800 text-xs">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-2 py-2 border border-gray-300 text-left text-gray-600 text-xs">
                    {user.email}
                  </td>
                  <td className="px-2 py-2 border border-gray-300 text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-2 py-2 border border-gray-300 text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-2 py-2 border border-gray-300 text-center">
                    <div className="flex justify-center gap-1">
                      <button
                        onClick={() => handleEditUser(user)}
                        className="p-1 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded transition"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        className="p-1 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <UserModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        isEdit={isEdit}
        formData={formData}
        setFormData={setFormData}
        onSave={handleSaveUser}
      />

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-in {
          animation: fade-in 0.2s ease-out;
        }
        @keyframes bounce-in {
          0% { opacity: 0; transform: scale(0.3); }
          50% { opacity: 1; transform: scale(1.2); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-bounce-in {
          animation: bounce-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}