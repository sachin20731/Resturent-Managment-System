// import Sidebar from "./component/Sidebar";
// import TopNavbar from "./component/TopNavbar";

// function App() {
//   return (
//     <div className="flex h-screen bg-slate-100">

//       <Sidebar />

//       <div className="flex-1 flex flex-col">

//         <TopNavbar />

//         <main className="flex-1 p-6 overflow-auto">
//           <div className="bg-white rounded-2xl p-6 shadow-sm">
//             Dashboard Content Here
//           </div>
//         </main>

//       </div>
//     </div>
//   );
// }

// export default App;

// import Sidebar from "./component/Sidebar";
// import TopNavbar from "./component/TopNavbar";
// import Dashboard from "./component/Pages/Dashboard";

// function App() {
//   return (
//     <div className="flex h-screen bg-slate-100">
//       <Sidebar />

//       <div className="flex-1 flex flex-col">
//         <TopNavbar />

//         <main className="flex-1 p-6 overflow-auto">
//           <Dashboard />
//         </main>
//       </div>
//     </div>
//   );
// }

// export default App;


// import { Routes, Route } from "react-router-dom";

// import MainLayout from "./component/MainLayout";
// import Dashboard from "./component/Pages/Dashboard";
// import Orders from "./component/Pages/Orders";
// import Menu from "./component/Pages/Menu";
// import Home from "./component/Pages/Home";

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route element={<MainLayout />}>
//         <Route index element={<Dashboard />} />
//         <Route path="orders" element={<Orders />} />
//         <Route path="menu" element={<Menu />} />
//       </Route>
//     </Routes>
//   );
// }
  
// export default App;



import { Routes, Route } from "react-router-dom";

import Home from "./component/Pages/Home";

import MainLayout from "./component/MainLayout";
import Dashboard from "./component/Pages/Dashboard";
import Orders from "./component/Pages/Orders";
import Menu from "./component/Pages/Menu";
import KitchenDisplay from "./component/Pages/KitchenDisplay";
import UserManagement from "./component/Pages/UserManagement";
import WaiterTablet from "./component/Pages/WaiterTablet";

function App() {
  return (
    <Routes>
      {/* Login/Home Page */}
      <Route path="/" element={<Home />} />

      <Route path="/kitchen" element={<KitchenDisplay />} />

      

      {/* Pages with Sidebar */}
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/inventory" element={<WaiterTablet />} />
      </Route>
    </Routes>
  );
}

export default App;