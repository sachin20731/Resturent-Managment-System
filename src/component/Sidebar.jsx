// import {
//   LayoutDashboard,
//   ClipboardList,
//   UtensilsCrossed,
//   Armchair,
//   ChefHat,
//   Package,
//   BarChart3,
//   Users,
//   Settings,
//   LogOut,
// } from "lucide-react";

// export default function Sidebar() {
//   const menuItems = [
//     { name: "Dashboard", icon: LayoutDashboard, active: true },
//     { name: "Orders", path: "/orders", icon: ClipboardList },
//     { name: "Menu", icon: UtensilsCrossed },
//     { name: "Tables", icon: Armchair },
//     { name: "Kitchen", icon: ChefHat },
//     { name: "Inventory", icon: Package },
//     { name: "Reports", icon: BarChart3 },
//     { name: "Users", icon: Users },
//     { name: "Settings", icon: Settings },
//   ];

//   return (
//     <aside className="w-72 h-screen bg-gradient-to-b from-[#0F3D2E] via-[#166534] to-[#22C55E] text-white flex flex-col shadow-2xl">

//       {/* Logo */}
//       <div className="px-6 py-4 border-b border-white/10">
//         <div className="flex items-center gap-3">
//           <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl shadow-lg">
//             🍽️
//           </div>

//           <div>
//             <h1 className="text-2xl font-bold tracking-wide">
//               RMS
//             </h1>
//             <p className="text-sm text-green-100">
//               Restaurant Management
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Navigation */}
//       <div className="flex-1 px-4 py-6 overflow-y-auto">
//         <ul className="space-y-2">
//           {menuItems.map((item, index) => {
//             const Icon = item.icon;

//             return (
//               <li key={index}>
//                 <button
//                   className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group
//                   ${
//                     item.active
//                       ? "bg-white/20 backdrop-blur-md border border-white/10 shadow-lg"
//                       : "hover:bg-white/10 hover:translate-x-1"
//                   }`}
//                 >
//                   <Icon
//                     size={20}
//                     className="group-hover:scale-110 transition-transform"
//                   />

//                   <span className="font-medium">
//                     {item.name}
//                   </span>
//                 </button>
//               </li>
//             );
//           })}
//         </ul>
//       </div>

//       {/* Footer */}
//       <div className="p-4 border-t border-white/10">

        

//         <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-red-500 hover:bg-red-600 transition-all duration-300 shadow-lg">
//           <LogOut size={20} />
//           Logout
//         </button>
//       </div>
//     </aside>
//   );
// }


// import {
//   LayoutDashboard,
//   ClipboardList,
//   UtensilsCrossed,
//   Armchair,
//   ChefHat,
//   Package,
//   BarChart3,
//   Users,
//   Settings,
//   LogOut,
// } from "lucide-react";

// import { NavLink } from "react-router-dom";

// export default function Sidebar() {
//   const menuItems = [
//     { name: "Dashboard", path: "/", icon: LayoutDashboard },
//     { name: "Orders", path: "/orders", icon: ClipboardList },
//     { name: "Menu", path: "/menu", icon: UtensilsCrossed },
//     { name: "Tables", path: "/tables", icon: Armchair },
//     { name: "Kitchen", path: "/kitchen", icon: ChefHat },
//     { name: "Inventory", path: "/inventory", icon: Package },
//     { name: "Reports", path: "/reports", icon: BarChart3 },
//     { name: "Users", path: "/users", icon: Users },
//     { name: "Settings", path: "/settings", icon: Settings },
//   ];

//   return (
//     <aside className="w-72 h-screen bg-gradient-to-b from-[#0F3D2E] via-[#166534] to-[#22C55E] text-white flex flex-col shadow-2xl">

//       {/* Logo */}
//       <div className="px-6 py-4 border-b border-white/10">
//         <div className="flex items-center gap-3">
//           <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl shadow-lg">
//             🍽️
//           </div>

//           <div>
//             <h1 className="text-2xl font-bold tracking-wide">
//               RMS
//             </h1>
//             <p className="text-sm text-green-100">
//               Restaurant Management
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Navigation */}
//       <div className="flex-1 px-4 py-6 overflow-y-auto">
//         <ul className="space-y-2">
//           {menuItems.map((item) => {
//             const Icon = item.icon;

//             return (
//               <li key={item.name}>
//                 <NavLink
//                   to={item.path}
//                   end={item.path === "/"}
//                   className={({ isActive }) =>
//                     `w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${
//                       isActive
//                         ? "bg-white/20 backdrop-blur-md border border-white/10 shadow-lg"
//                         : "hover:bg-white/10 hover:translate-x-1"
//                     }`
//                   }
//                 >
//                   <Icon
//                     size={20}
//                     className="group-hover:scale-110 transition-transform"
//                   />

//                   <span className="font-medium">
//                     {item.name}
//                   </span>
//                 </NavLink>
//               </li>
//             );
//           })}
//         </ul>
//       </div>

//       {/* Footer */}
//       <div className="p-4 border-t border-white/10">
//         <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-red-500 hover:bg-red-600 transition-all duration-300 shadow-lg">
//           <LogOut size={20} />
//           Logout
//         </button>
//       </div>
//     </aside>
//   );
// }


import { useState } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  UtensilsCrossed,
  Armchair,
  ChefHat,
  Package,
  BarChart3,
  Users,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Orders", path: "/orders", icon: ClipboardList },
    { name: "Menu", path: "/menu", icon: UtensilsCrossed },
    { name: "Tables", path: "/kitchen", icon: Armchair },
    { name: "Kitchen", path: "/kitchen", icon: ChefHat },
    { name: "Inventory", path: "/inventory", icon: Package },
    { name: "Reports", path: "/reports", icon: BarChart3 },
    { name: "Users", path: "/users", icon: Users },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <aside
      className={`
        ${collapsed ? "w-30" : "w-72"}
        h-screen
        bg-gradient-to-b
        from-[#0F3D2E]
        via-[#166534]
        to-[#22C55E]
        text-white
        flex
        flex-col
        shadow-2xl
        transition-all
        duration-300
        relative
      `}
    >
      {/* Header */}
      <div className="px-4 py-4 border-b border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
              🍽️
            </div>

            {!collapsed && (
              <div>
                <h1 className="text-xl font-bold">
                  RMS
                </h1>

                <p className="text-xs text-green-100">
                  Restaurant Management
                </p>
              </div>
            )}
          </div>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg hover:bg-white/10"
          >
            {collapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-3 py-5 overflow-y-auto">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `
                    flex
                    items-center
                    ${collapsed ? "justify-center" : "gap-4"}
                    px-4
                    py-3
                    rounded-xl
                    transition-all
                    duration-300
                    group
                    ${
                      isActive
                        ? "bg-white/20 border border-white/10 shadow-lg"
                        : "hover:bg-white/10"
                    }
                  `
                  }
                >
                  <Icon
                    size={20}
                    className="group-hover:scale-110 transition-transform"
                  />

                  {!collapsed && (
                    <span className="font-medium">
                      {item.name}
                    </span>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-white/10">
        <button
          className={`
            w-full
            flex
            items-center
            ${
              collapsed
                ? "justify-center"
                : "justify-center gap-3"
            }
            px-4
            py-3
            rounded-xl
            bg-red-500
            hover:bg-red-600
            transition-all
            duration-300
          `}
        >
          <LogOut size={20} />

          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}