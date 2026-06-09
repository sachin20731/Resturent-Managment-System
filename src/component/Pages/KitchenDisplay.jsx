

// import { ClipboardList, ChefHat, CheckCircle, Clock, Bell } from "lucide-react";

// export default function KitchenDisplay() {
//   return (
//     <div className="min-h-screen bg-green-950 p-3 md:p-4">

//       {/* HEADER - compact grid for tablets */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">

//         {/* Logo */}
//         <div className="bg-white rounded-2xl p-2 shadow-sm flex items-center gap-3">
//           <div className="w-7 h-7 rounded-full border-2 border-green-600 flex items-center justify-center">
//             <ChefHat size={16} className="text-green-600" />
//           </div>
//           <div>
//             <h1 className="text-sm font-bold text-green-700 leading-tight">GREENBITE</h1>
//             <h2 className="text-xs font-semibold text-gray-700">KITCHEN DISPLAY</h2>
//           </div>
//         </div>

//         {/* Stats: New Orders */}
//         <div className="bg-white rounded-2xl shadow-sm p-3 border border-orange-300 flex items-center gap-2">
//           <ClipboardList size={28} className="text-orange-500" />
//           <div>
//             <div className="text-2xl font-bold text-orange-500">5</div>
//             <p className="text-xs font-semibold">NEW ORDERS</p>
//           </div>
//         </div>

//         {/* Stats: Preparing */}
//         <div className="bg-white rounded-2xl shadow-sm p-3 border border-blue-300 flex items-center gap-2">
//           <ChefHat size={28} className="text-blue-500" />
//           <div>
//             <div className="text-2xl font-bold text-blue-500">3</div>
//             <p className="text-xs font-semibold">PREPARING</p>
//           </div>
//         </div>

//         {/* Stats + Clock */}
//         <div className="bg-white rounded-2xl shadow-sm p-3 flex justify-between items-center">
//           <div className="flex items-center gap-2">
//             <CheckCircle size={24} className="text-green-600" />
//             <div>
//               <div className="text-2xl font-bold text-green-600">2</div>
//               <div className="text-xs font-semibold">READY</div>
//             </div>
//           </div>
//           <div className="text-right">
//             <div className="text-base font-bold">12:45 PM</div>
//             <div className="text-xs text-green-600 font-semibold">Jun 03, 2026</div>
//           </div>
//         </div>
//       </div>

//       {/* BOARD - three columns with reduced spacing */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

//         {/* NEW ORDERS COLUMN */}
//         <div>
//           <div className="bg-orange-500 text-white rounded-t-2xl p-2 flex justify-between items-center">
//             <h2 className="text-base font-bold">NEW ORDERS</h2>
//             <span className="bg-white text-orange-500 px-2 py-0.5 rounded-full text-xs font-bold">5</span>
//           </div>
//           <div className="bg-white rounded-b-2xl p-3 shadow-sm space-y-3">
//             {/* Order Card */}
//             <div className="border rounded-2xl p-3">
//               <div className="flex justify-between items-center">
//                 <span className="bg-orange-500 text-white px-3 py-1 rounded-lg text-xs font-bold">Table 05</span>
//                 <span className="text-xs text-gray-500">12:44 PM</span>
//               </div>
//               <h3 className="text-lg font-bold mt-2">Order #1254</h3>
//               <ul className="mt-2 space-y-1 text-sm">
//                 <li>• 2 x Chicken Burger</li>
//                 <li>• 1 x French Fries</li>
//                 <li>• 2 x Coca Cola</li>
//               </ul>
//               <div className="mt-3 bg-orange-50 text-orange-600 p-2 rounded-lg text-xs">⚠ No Onions</div>
//               <button className="w-full mt-3 bg-orange-500 text-white py-2 rounded-lg text-sm font-semibold">
//                 START PREPARING
//               </button>
//             </div>

//             <div className="border rounded-2xl p-3">
//               <div className="flex justify-between items-center">
//                 <span className="bg-orange-500 text-white px-3 py-1 rounded-lg text-xs font-bold">Table 05</span>
//                 <span className="text-xs text-gray-500">12:44 PM</span>
//               </div>
//               <h3 className="text-lg font-bold mt-2">Order #1254</h3>
//               <ul className="mt-2 space-y-1 text-sm">
//                 <li>• 2 x Chicken Burger</li>
//                 <li>• 1 x French Fries</li>
//                 <li>• 2 x Coca Cola</li>
//               </ul>
//               <div className="mt-3 bg-orange-50 text-orange-600 p-2 rounded-lg text-xs">⚠ No Onions</div>
//               <button className="w-full mt-3 bg-orange-500 text-white py-2 rounded-lg text-sm font-semibold">
//                 START PREPARING
//               </button>
//             </div>
//             {/* Additional orders can be mapped here */}
//           </div>
//         </div>

//         {/* PREPARING COLUMN */}
//         <div>
//           <div className="bg-blue-500 text-white rounded-t-2xl p-2 flex justify-between items-center">
//             <h2 className="text-base font-bold">PREPARING</h2>
//             <span className="bg-white text-blue-500 px-2 py-0.5 rounded-full text-xs font-bold">3</span>
//           </div>
//           <div className="bg-white rounded-b-2xl p-3 shadow-sm space-y-3">
//             <div className="border rounded-2xl p-3">
//               <div className="flex justify-between items-center">
//                 <span className="bg-blue-500 text-white px-3 py-1 rounded-lg text-xs font-bold">Table 03</span>
//                 <div className="flex items-center gap-1 text-blue-500 text-xs">
//                   <Clock size={12} /> 03:25
//                 </div>
//               </div>
//               <h3 className="text-lg font-bold mt-2">Order #1251</h3>
//               <ul className="mt-2 space-y-1 text-sm">
//                 <li>• Chicken Biriyani</li>
//                 <li>• Raita</li>
//                 <li>• Pepsi</li>
//               </ul>
//               <div className="mt-3">
//                 <div className="flex justify-between text-xs">
//                   <span>Progress</span>
//                   <span>65%</span>
//                 </div>
//                 <div className="h-1.5 bg-gray-200 rounded-full mt-1">
//                   <div className="h-1.5 w-2/3 bg-blue-500 rounded-full"></div>
//                 </div>
//               </div>
//               <button className="w-full mt-3 bg-blue-500 text-white py-2 rounded-lg text-sm font-semibold">
//                 MARK READY
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* READY COLUMN */}
//         <div>
//           <div className="bg-green-500 text-white rounded-t-2xl p-2 flex justify-between items-center">
//             <h2 className="text-base font-bold">READY</h2>
//             <span className="bg-white text-green-600 px-2 py-0.5 rounded-full text-xs font-bold">2</span>
//           </div>
//           <div className="bg-white rounded-b-2xl p-3 shadow-sm space-y-3">
//             <div className="border rounded-2xl p-3">
//               <div className="flex justify-between items-center">
//                 <span className="bg-green-500 text-white px-3 py-1 rounded-lg text-xs font-bold">Table 01</span>
//                 <span className="text-xs text-gray-500">12:35 PM</span>
//               </div>
//               <h3 className="text-lg font-bold mt-2">Order #1248</h3>
//               <ul className="mt-2 space-y-1 text-sm">
//                 <li>• 2 x Veg Burger</li>
//                 <li>• 1 x French Fries</li>
//                 <li>• 2 x Sprite</li>
//               </ul>
//               <div className="mt-3 text-green-600 font-bold text-sm">✓ Ready to Serve</div>
//             </div>

//             {/* Notification card */}
//             <div className="bg-green-50 rounded-2xl p-3 flex justify-between items-center">
//               <div className="flex items-center gap-2">
//                 <Bell size={18} className="text-green-600" />
//                 <div>
//                   <div className="text-green-600 font-semibold text-xs">NEW ORDER RECEIVED</div>
//                   <div className="font-bold text-sm">Table 10 - Order #1257</div>
//                 </div>
//               </div>
//               <div className="text-xs">12:45 PM</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import {
  ClipboardList,
  ChefHat,
  CheckCircle,
  Clock,
  Bell,
  LogOut,
  TrendingUp,
} from "lucide-react";

export default function KitchenDisplay({ onLogout }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const formatDate = (date) => date.toLocaleDateString([], { month: "short", day: "numeric" });

  // Mock data – replace with API calls
  const stats = { newOrders: 5, preparing: 3, ready: 2 };
  const newOrdersList = [
    { id: "#1254", table: "Table 05", time: "12:44 PM", items: ["2 x Chicken Burger", "1 x French Fries", "2 x Coca Cola"], note: "No Onions" },
    { id: "#1255", table: "Table 02", time: "12:50 PM", items: ["1 x Margherita Pizza", "1 x Garlic Bread", "1 x Sprite"], note: "Extra Cheese" },
  ];
  const preparingOrders = [
    { id: "#1251", table: "Table 03", time: "12:30 PM", items: ["Chicken Biriyani", "Raita", "Pepsi"], progress: 65 },
  ];
  const readyOrders = [
    { id: "#1248", table: "Table 01", time: "12:35 PM", items: ["2 x Veg Burger", "1 x French Fries", "2 x Sprite"] },
  ];

  const handleLogout = () => {
    if (onLogout) onLogout();
    else { alert("Logged out"); window.location.href = "/login"; }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-5">
      {/* Header – sticky for tablet */}
      <div className="sticky top-0 z-10 bg-gray-100/95 backdrop-blur-sm pb-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2 bg-white rounded-xl shadow-sm px-3 py-1.5">
            <div className="bg-green-100 p-1.5 rounded-full">
              <ChefHat size={22} className="text-green-700" />
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-800">GREENBITE</h1>
              <p className="text-[11px] text-gray-500">Kitchen Display</p>
            </div>
          </div>

          {/* Quick stats – compact cards */}
          <div className="flex gap-2">
            <div className="bg-white rounded-xl shadow-sm px-3 py-1.5 flex items-center gap-2 min-w-[70px]">
              <ClipboardList size={18} className="text-amber-600" />
              <div>
                <div className="text-lg font-bold text-amber-700">{stats.newOrders}</div>
                <p className="text-[10px] text-gray-500">New</p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm px-3 py-1.5 flex items-center gap-2 min-w-[70px]">
              <ChefHat size={18} className="text-blue-600" />
              <div>
                <div className="text-lg font-bold text-blue-700">{stats.preparing}</div>
                <p className="text-[10px] text-gray-500">Prep</p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm px-3 py-1.5 flex items-center gap-2 min-w-[70px]">
              <CheckCircle size={18} className="text-green-600" />
              <div>
                <div className="text-lg font-bold text-green-700">{stats.ready}</div>
                <p className="text-[10px] text-gray-500">Ready</p>
              </div>
            </div>
          </div>

          {/* Time & Logout */}
          <div className="flex items-center gap-2">
            <div className="bg-white rounded-xl shadow-sm px-3 py-1.5 text-right">
              <div className="text-base font-bold text-gray-800">{formatTime(currentTime)}</div>
              <div className="text-[10px] text-gray-500">{formatDate(currentTime)}</div>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white rounded-xl px-3 py-2 flex items-center gap-1.5 transition shadow-sm"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline text-sm">Exit</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3‑column board – tablet friendly */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
        {/* NEW ORDERS */}
        <div className="flex flex-col h-full">
          <div className="bg-amber-600 rounded-t-xl px-4 py-2.5 flex justify-between items-center">
            <h2 className="text-white font-semibold text-base">🆕 New Orders</h2>
            <span className="bg-white text-amber-700 px-2 py-0.5 rounded-full text-xs font-bold">{stats.newOrders}</span>
          </div>
          <div className="bg-orange-100 rounded-b-xl shadow-md p-3 flex-1 space-y-3">
            {newOrdersList.map((order, idx) => (
              <div key={idx} className="border border-orange-900 rounded-lg p-3 hover:bg-gray-50 transition">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full text-xs font-semibold">
                      {order.table}
                    </span>
                    <h3 className="font-bold text-gray-800 text-sm mt-1.5">{order.id}</h3>
                  </div>
                  <span className="text-xs font-bold text-black">{order.time}</span>
                </div>
                <ul className="text-xs text-black font-bold space-y-0.5 mt-2">
                  {order.items.map((item, i) => <li key={i}>• {item}</li>)}
                </ul>
                {order.note && (
                  <div className="mt-2 bg-amber-50 text-amber-700 p-1.5 rounded-lg text-xs flex items-center gap-1">
                    <TrendingUp size={12} /> ⚠ {order.note}
                  </div>
                )}
                <button className="w-full mt-3 bg-amber-600 hover:bg-amber-700 text-white py-2 rounded-lg text-sm font-medium transition">
                  Start Preparing
                </button>
              </div>
            ))}
            {newOrdersList.length === 0 && <div className="text-center text-gray-400 py-8 text-sm">No new orders</div>}
          </div>
        </div>

        {/* PREPARING */}
        <div className="flex flex-col h-full">
          <div className="bg-blue-600 rounded-t-xl px-4 py-2.5 flex justify-between items-center">
            <h2 className="text-white font-semibold text-base">👨‍🍳 Preparing</h2>
            <span className="bg-white text-blue-700 px-2 py-0.5 rounded-full text-xs font-bold">{stats.preparing}</span>
          </div>
          <div className="bg-blue-100 rounded-b-xl shadow-md p-3 flex-1 space-y-3">
            {preparingOrders.map((order, idx) => (
              <div key={idx} className="border border-blue-900 rounded-lg p-3 hover:bg-gray-50 transition">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-full text-xs font-semibold">
                      {order.table}
                    </span>
                    <h3 className="font-bold text-gray-800 text-sm mt-1.5">{order.id}</h3>
                  </div>
                  <div className="flex items-center gap-1 text-blue-600 text-xs">
                    <Clock size={12} /> {order.time}
                  </div>
                </div>
                <ul className="text-xs text-black font-bold space-y-0.5 mt-2">
                  {order.items.map((item, i) => <li key={i}>• {item}</li>)}
                </ul>
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Progress</span>
                    <span>{order.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${order.progress}%` }}></div>
                  </div>
                </div>
                <button className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium transition">
                  Mark Ready
                </button>
              </div>
            ))}
            {preparingOrders.length === 0 && <div className="text-center text-gray-400 py-8 text-sm">No orders in prep</div>}
          </div>
        </div>

        {/* READY TO SERVE */}
        <div className="flex flex-col h-full">
          <div className="bg-green-600 rounded-t-xl px-4 py-2.5 flex justify-between items-center">
            <h2 className="text-white font-semibold text-base">✅ Ready to Serve</h2>
            <span className="bg-white text-green-700 px-2 py-0.5 rounded-full text-xs font-bold">{stats.ready}</span>
          </div>
          <div className="bg-green-100 rounded-b-xl shadow-md p-3 flex-1 space-y-3">
            {readyOrders.map((order, idx) => (
              <div key={idx} className="border border-green-900 rounded-lg p-3 hover:bg-green-50/40 transition">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="bg-green-100 text-green-800 px-2.5 py-0.5 rounded-full text-xs font-semibold">
                      {order.table}
                    </span>
                    <h3 className="font-bold text-gray-800 text-sm mt-1.5">{order.id}</h3>
                  </div>
                  <span className="text-xs font-bold text-black">{order.time}</span>
                </div>
                <ul className="text-xs text-black font-bold space-y-0.5 mt-2">
                  {order.items.map((item, i) => <li key={i}>• {item}</li>)}
                </ul>
                <div className="mt-2 text-green-700 font-medium text-xs flex items-center gap-1">
                  <CheckCircle size={14} /> Ready for pickup
                </div>

                 <button className="w-full mt-3 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg text-sm font-medium transition">
                  Inform Waiter
                </button>
              </div>
              
            ))}
            {readyOrders.length === 0 && <div className="text-center text-gray-400 py-8 text-sm">No ready orders</div>}
          </div>

          
        </div>
      </div>

      {/* Floating Notification Bell – subtle but visible */}
      <div className="fixed bottom-5 right-5">
        <div className="relative">
          <button className="bg-white rounded-full p-2.5 shadow-md hover:shadow-lg transition">
            <Bell size={22} className="text-green-700" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">3</span>
          </button>
        </div>
      </div>
    </div>
  );
}