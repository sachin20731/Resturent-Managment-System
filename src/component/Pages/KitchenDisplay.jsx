// import { Clock, Flame, CheckCircle2, ChefHat } from "lucide-react";

// export default function KitchenDisplay() {
//   const newOrders = [
//     {
//       id: 1254,
//       table: "T05",
//       items: ["Chicken Burger x2", "French Fries x1", "Coca Cola x2", "Onion Rings x1", "BBQ Wings x3"],
//       note: "No Onions",
//       priority: "high",
//     },
//     {
//       id: 1255,
//       table: "T08",
//       items: ["Veg Pizza x1", "Sprite x2", "Garlic Bread x1"],
//       note: "",
//     },
//   ];

//   const preparingOrders = [
//     {
//       id: 1251,
//       table: "T03",
//       timer: "03:25",
//       items: ["Chicken Biriyani", "Raita", "Gulab Jamun x2"],
//       progress: 65,
//     },
//   ];

//   const readyOrders = [
//     {
//       id: 1248,
//       table: "T01",
//       items: ["Veg Burger x2", "Sprite x2", "French Fries x1"],
//       readySince: "2 min ago",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#0A1F12] via-[#0B2A15] to-[#071A0E] p-4 md:p-6 font-sans">
//       {/* Header */}
//       <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
//         <div className="flex items-center gap-2">
//           <ChefHat className="h-6 w-6 text-emerald-400" />
//           <h1 className="text-2xl font-bold text-white">Kitchen Display</h1>
//         </div>
//         <div className="rounded-full bg-white/10 px-4 py-2 text-sm text-gray-300 backdrop-blur-sm">
//           {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
//         </div>
//       </div>

//       {/* Stats Cards */}
//       <div className="mb-8 grid grid-cols-3 gap-3 sm:gap-4">
//         {/* New Orders Stat */}
//         <div className="rounded-2xl bg-gradient-to-br from-emerald-900/40 to-emerald-800/20 border border-emerald-500/30 p-4 backdrop-blur-sm">
//           <div className="text-3xl font-bold text-emerald-400">{newOrders.length}</div>
//           <div className="mt-1 text-sm text-gray-300">New Orders</div>
//         </div>
//         {/* Preparing Stat */}
//         <div className="rounded-2xl bg-gradient-to-br from-amber-900/40 to-amber-800/20 border border-amber-500/30 p-4 backdrop-blur-sm">
//           <div className="text-3xl font-bold text-amber-400">{preparingOrders.length}</div>
//           <div className="mt-1 text-sm text-gray-300">Preparing</div>
//         </div>
//         {/* Ready Stat */}
//         <div className="rounded-2xl bg-gradient-to-br from-green-900/40 to-green-800/20 border border-green-500/30 p-4 backdrop-blur-sm">
//           <div className="text-3xl font-bold text-green-400">{readyOrders.length}</div>
//           <div className="mt-1 text-sm text-gray-300">Ready</div>
//         </div>
//       </div>

//       {/* Three Columns */}
//       <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
//         {/* NEW ORDERS COLUMN */}
//         <div className="flex flex-col">
//           <h2 className="mb-4 text-xl font-bold tracking-wide text-emerald-400 border-b border-emerald-500/30 pb-2">
//             NEW ORDERS
//           </h2>
//           <div className="space-y-5">
//             {newOrders.length === 0 ? (
//               <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-8 text-center text-gray-400 backdrop-blur-sm">
//                 No orders
//               </div>
//             ) : (
//               newOrders.map((order) => (
//                 <div
//                   key={order.id}
//                   className="group relative overflow-hidden rounded-3xl border-l-4 border-l-emerald-500 bg-white/5 backdrop-blur-md transition-all hover:scale-[1.01] hover:bg-white/10"
//                 >
//                   <div className="p-5">
//                     {/* Order Header */}
//                     <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
//                       <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/20 px-4 py-1.5 text-sm font-bold text-emerald-300">
//                         {order.table}
//                       </div>
//                       <div className="text-sm text-gray-400">#{order.id}</div>
//                     </div>
//                     {/* Order Items - scrollable */}
//                     <div className="max-h-40 overflow-y-auto pr-1">
//                       <div className="space-y-1.5 text-sm text-gray-200">
//                         {order.items.map((item, idx) => (
//                           <div key={idx} className="flex items-start gap-2">
//                             <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
//                             <span>{item}</span>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                     {/* Note */}
//                     {order.note && (
//                       <div className="mt-4 flex items-start gap-2 rounded-xl bg-orange-500/10 p-2 text-sm text-orange-300">
//                         <Flame size={16} className="mt-0.5 shrink-0" />
//                         <span>Note: {order.note}</span>
//                       </div>
//                     )}
//                     {/* Action Button */}
//                     <button className="mt-5 w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 active:scale-95">
//                       Start Preparing
//                     </button>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         {/* PREPARING COLUMN */}
//         <div className="flex flex-col">
//           <h2 className="mb-4 text-xl font-bold tracking-wide text-amber-400 border-b border-amber-500/30 pb-2">
//             PREPARING
//           </h2>
//           <div className="space-y-5">
//             {preparingOrders.length === 0 ? (
//               <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-8 text-center text-gray-400 backdrop-blur-sm">
//                 No orders
//               </div>
//             ) : (
//               preparingOrders.map((order) => (
//                 <div
//                   key={order.id}
//                   className="group relative overflow-hidden rounded-3xl border-l-4 border-l-amber-500 bg-white/5 backdrop-blur-md transition-all hover:scale-[1.01] hover:bg-white/10"
//                 >
//                   <div className="p-5">
//                     {/* Order Header */}
//                     <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
//                       <div className="rounded-xl border border-amber-500/30 bg-amber-500/20 px-4 py-1.5 text-sm font-bold text-amber-300">
//                         {order.table}
//                       </div>
//                       <div className="flex items-center gap-3 text-sm text-gray-400">
//                         <span>#{order.id}</span>
//                         <div className="flex items-center gap-1 text-amber-400">
//                           <Clock size={14} />
//                           {order.timer}
//                         </div>
//                       </div>
//                     </div>
//                     {/* Order Items */}
//                     <div className="max-h-40 overflow-y-auto pr-1">
//                       <div className="space-y-1.5 text-sm text-gray-200">
//                         {order.items.map((item, idx) => (
//                           <div key={idx} className="flex items-start gap-2">
//                             <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-400" />
//                             <span>{item}</span>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                     {/* Progress Bar */}
//                     <div className="mt-4">
//                       <div className="mb-1 flex justify-between text-xs text-gray-400">
//                         <span>Preparation</span>
//                         <span>{order.progress}%</span>
//                       </div>
//                       <div className="h-2 w-full overflow-hidden rounded-full bg-gray-700">
//                         <div
//                           className="h-full rounded-full bg-amber-500 transition-all duration-500"
//                           style={{ width: `${order.progress}%` }}
//                         />
//                       </div>
//                     </div>
//                     {/* Action Button */}
//                     <button className="mt-5 w-full rounded-xl bg-amber-600 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-500 active:scale-95">
//                       Mark Ready
//                     </button>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         {/* READY COLUMN */}
//         <div className="flex flex-col">
//           <h2 className="mb-4 text-xl font-bold tracking-wide text-green-400 border-b border-green-500/30 pb-2">
//             READY
//           </h2>
//           <div className="space-y-5">
//             {readyOrders.length === 0 ? (
//               <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-8 text-center text-gray-400 backdrop-blur-sm">
//                 No orders
//               </div>
//             ) : (
//               readyOrders.map((order) => (
//                 <div
//                   key={order.id}
//                   className="group relative overflow-hidden rounded-3xl border-l-4 border-l-green-500 bg-white/5 backdrop-blur-md transition-all hover:scale-[1.01] hover:bg-white/10"
//                 >
//                   <div className="p-5">
//                     {/* Order Header */}
//                     <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
//                       <div className="rounded-xl border border-green-500/30 bg-green-500/20 px-4 py-1.5 text-sm font-bold text-green-300">
//                         {order.table}
//                       </div>
//                       <div className="text-sm text-gray-400">#{order.id}</div>
//                     </div>
//                     {/* Order Items */}
//                     <div className="max-h-40 overflow-y-auto pr-1">
//                       <div className="space-y-1.5 text-sm text-gray-200">
//                         {order.items.map((item, idx) => (
//                           <div key={idx} className="flex items-start gap-2">
//                             <span className="mt-1 h-1.5 w-1.5 rounded-full bg-green-400" />
//                             <span>{item}</span>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                     {/* Ready indicator */}
//                     <div className="mt-3 flex items-center gap-2 text-green-400">
//                       <CheckCircle2 size={18} />
//                       <span className="text-sm font-medium">Ready • {order.readySince}</span>
//                     </div>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// import {
//   ClipboardList,
//   ChefHat,
//   CheckCircle,
//   Clock,
//   Bell,
// } from "lucide-react";

// export default function KitchenDisplay() {
//   return (
//     <div className="min-h-screen bg-[#f6f7fb] p-4">

//       {/* HEADER */}
//       <div className="grid grid-cols-4 gap-2 mb-2">

//         {/* Logo */}
//         <div className="bg-white rounded-3xl p-3 shadow-sm flex items-center gap-5">

//           <div className="w-9 h-9 rounded-full border-4 border-green-600 flex items-center justify-center">
//             <ChefHat
//               size={20}
//               className="text-green-600"
//             />
//           </div>

//           <div>
//             <h1 className="text-1xl font-bold text-green-700">
//               GREENBITE
//             </h1>

//             <h2 className="text-1xl font-semibold text-gray-700">
//               KITCHEN DISPLAY
//             </h2>

            
//           </div>

//         </div>

//         {/* Stats */}
//         <div className="bg-white rounded-3xl shadow-sm p-6 border border-orange-300 flex items-center gap-4">

//           <ClipboardList
//             size={45}
//             className="text-orange-500"
//           />

//           <div>
//             <h2 className="text-5xl font-bold text-orange-500">
//               5
//             </h2>

//             <p className="font-semibold">
//               NEW ORDERS
//             </p>
//           </div>

//         </div>

//         <div className="bg-white rounded-3xl shadow-sm p-6 border border-blue-300 flex items-center gap-4">

//           <ChefHat
//             size={45}
//             className="text-blue-500"
//           />

//           <div>
//             <h2 className="text-5xl font-bold text-blue-500">
//               3
//             </h2>

//             <p className="font-semibold">
//               PREPARING
//             </p>
//           </div>

//         </div>

//         <div className="bg-white rounded-3xl shadow-sm p-6 flex justify-between items-center">

//           <div>

//             <div className="flex items-center gap-3">

//               <CheckCircle
//                 size={35}
//                 className="text-green-600"
//               />

//               <div>
//                 <div className="text-5xl font-bold text-green-600">
//                   2
//                 </div>

//                 <div className="font-semibold">
//                   READY
//                 </div>
//               </div>

//             </div>

//           </div>

//           <div className="text-right">

//             <div className="text-4xl font-bold">
//               12:45 PM
//             </div>

//             <div className="text-green-600 font-semibold">
//               June 03, 2026
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* BOARD */}
//       <div className="grid grid-cols-3 gap-6">

//         {/* NEW ORDERS */}
//         <div>

//           <div className="bg-orange-500 text-white rounded-t-3xl p-4 flex justify-between items-center">

//             <h2 className="text-2xl font-bold">
//               NEW ORDERS
//             </h2>

//             <span className="bg-white text-orange-500 px-3 py-1 rounded-full font-bold">
//               5
//             </span>

//           </div>

//           <div className="bg-white rounded-b-3xl p-4 shadow-sm">

//             <div className="bg-white border rounded-3xl p-5 mb-4">

//               <div className="flex justify-between">

//                 <span className="bg-orange-500 text-white px-4 py-2 rounded-xl">
//                   Table 05
//                 </span>

//                 <span>12:44 PM</span>

//               </div>

//               <h3 className="text-4xl font-bold mt-4">
//                 Order #1254
//               </h3>

//               <ul className="mt-4 space-y-2 text-lg">
//                 <li>• 2 x Chicken Burger</li>
//                 <li>• 1 x French Fries</li>
//                 <li>• 2 x Coca Cola</li>
//               </ul>

//               <div className="mt-4 bg-orange-50 text-orange-600 p-3 rounded-xl">
//                 ⚠ No Onions
//               </div>

//               <button className="w-full mt-4 bg-orange-500 text-white py-4 rounded-xl text-lg font-semibold">
//                 START PREPARING
//               </button>

//             </div>

//           </div>

//         </div>

//         {/* PREPARING */}
//         <div>

//           <div className="bg-blue-500 text-white rounded-t-3xl p-4 flex justify-between">

//             <h2 className="text-2xl font-bold">
//               PREPARING
//             </h2>

//             <span className="bg-white text-blue-500 px-3 py-1 rounded-full font-bold">
//               3
//             </span>

//           </div>

//           <div className="bg-white rounded-b-3xl p-4 shadow-sm">

//             <div className="border rounded-3xl p-5">

//               <div className="flex justify-between">

//                 <span className="bg-blue-500 text-white px-4 py-2 rounded-xl">
//                   Table 03
//                 </span>

//                 <div className="flex items-center gap-2 text-blue-500">
//                   <Clock size={18} />
//                   03:25
//                 </div>

//               </div>

//               <h3 className="text-4xl font-bold mt-4">
//                 Order #1251
//               </h3>

//               <ul className="mt-4 space-y-2 text-lg">
//                 <li>• Chicken Biriyani</li>
//                 <li>• Raita</li>
//                 <li>• Pepsi</li>
//               </ul>

//               <div className="mt-5">

//                 <div className="flex justify-between mb-2">
//                   <span>Progress</span>
//                   <span>65%</span>
//                 </div>

//                 <div className="h-3 bg-gray-200 rounded-full">

//                   <div className="h-3 w-2/3 bg-blue-500 rounded-full"></div>

//                 </div>

//               </div>

//               <button className="w-full mt-5 bg-blue-500 text-white py-4 rounded-xl text-lg font-semibold">
//                 MARK READY
//               </button>

//             </div>

//           </div>

//         </div>

//         {/* READY */}
//         <div>

//           <div className="bg-green-500 text-white rounded-t-3xl p-4 flex justify-between">

//             <h2 className="text-2xl font-bold">
//               READY
//             </h2>

//             <span className="bg-white text-green-600 px-3 py-1 rounded-full font-bold">
//               2
//             </span>

//           </div>

//           <div className="bg-white rounded-b-3xl p-4 shadow-sm">

//             <div className="border rounded-3xl p-5">

//               <div className="flex justify-between">

//                 <span className="bg-green-500 text-white px-4 py-2 rounded-xl">
//                   Table 01
//                 </span>

//                 <span>12:35 PM</span>

//               </div>

//               <h3 className="text-4xl font-bold mt-4">
//                 Order #1248
//               </h3>

//               <ul className="mt-4 space-y-2 text-lg">
//                 <li>• 2 x Veg Burger</li>
//                 <li>• 1 x French Fries</li>
//                 <li>• 2 x Sprite</li>
//               </ul>

//               <div className="mt-5 text-green-600 font-bold text-xl">
//                 ✓ Ready to Serve
//               </div>

//             </div>

//             <div className="mt-6 bg-green-50 rounded-2xl p-5 flex justify-between items-center">

//               <div className="flex items-center gap-3">

//                 <Bell
//                   size={28}
//                   className="text-green-600"
//                 />

//                 <div>

//                   <div className="text-green-600 font-semibold">
//                     NEW ORDER RECEIVED
//                   </div>

//                   <div className="font-bold">
//                     Table 10 - Order #1257
//                   </div>

//                 </div>

//               </div>

//               <div>12:45 PM</div>

//             </div>

//           </div>

//         </div>

//       </div>

//     </div>
//   );
// }


import { ClipboardList, ChefHat, CheckCircle, Clock, Bell } from "lucide-react";

export default function KitchenDisplay() {
  return (
    <div className="min-h-screen bg-green-950 p-3 md:p-4">

      {/* HEADER - compact grid for tablets */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">

        {/* Logo */}
        <div className="bg-white rounded-2xl p-2 shadow-sm flex items-center gap-3">
          <div className="w-7 h-7 rounded-full border-2 border-green-600 flex items-center justify-center">
            <ChefHat size={16} className="text-green-600" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-green-700 leading-tight">GREENBITE</h1>
            <h2 className="text-xs font-semibold text-gray-700">KITCHEN DISPLAY</h2>
          </div>
        </div>

        {/* Stats: New Orders */}
        <div className="bg-white rounded-2xl shadow-sm p-3 border border-orange-300 flex items-center gap-2">
          <ClipboardList size={28} className="text-orange-500" />
          <div>
            <div className="text-2xl font-bold text-orange-500">5</div>
            <p className="text-xs font-semibold">NEW ORDERS</p>
          </div>
        </div>

        {/* Stats: Preparing */}
        <div className="bg-white rounded-2xl shadow-sm p-3 border border-blue-300 flex items-center gap-2">
          <ChefHat size={28} className="text-blue-500" />
          <div>
            <div className="text-2xl font-bold text-blue-500">3</div>
            <p className="text-xs font-semibold">PREPARING</p>
          </div>
        </div>

        {/* Stats + Clock */}
        <div className="bg-white rounded-2xl shadow-sm p-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <CheckCircle size={24} className="text-green-600" />
            <div>
              <div className="text-2xl font-bold text-green-600">2</div>
              <div className="text-xs font-semibold">READY</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-base font-bold">12:45 PM</div>
            <div className="text-xs text-green-600 font-semibold">Jun 03, 2026</div>
          </div>
        </div>
      </div>

      {/* BOARD - three columns with reduced spacing */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* NEW ORDERS COLUMN */}
        <div>
          <div className="bg-orange-500 text-white rounded-t-2xl p-2 flex justify-between items-center">
            <h2 className="text-base font-bold">NEW ORDERS</h2>
            <span className="bg-white text-orange-500 px-2 py-0.5 rounded-full text-xs font-bold">5</span>
          </div>
          <div className="bg-white rounded-b-2xl p-3 shadow-sm space-y-3">
            {/* Order Card */}
            <div className="border rounded-2xl p-3">
              <div className="flex justify-between items-center">
                <span className="bg-orange-500 text-white px-3 py-1 rounded-lg text-xs font-bold">Table 05</span>
                <span className="text-xs text-gray-500">12:44 PM</span>
              </div>
              <h3 className="text-lg font-bold mt-2">Order #1254</h3>
              <ul className="mt-2 space-y-1 text-sm">
                <li>• 2 x Chicken Burger</li>
                <li>• 1 x French Fries</li>
                <li>• 2 x Coca Cola</li>
              </ul>
              <div className="mt-3 bg-orange-50 text-orange-600 p-2 rounded-lg text-xs">⚠ No Onions</div>
              <button className="w-full mt-3 bg-orange-500 text-white py-2 rounded-lg text-sm font-semibold">
                START PREPARING
              </button>
            </div>

            <div className="border rounded-2xl p-3">
              <div className="flex justify-between items-center">
                <span className="bg-orange-500 text-white px-3 py-1 rounded-lg text-xs font-bold">Table 05</span>
                <span className="text-xs text-gray-500">12:44 PM</span>
              </div>
              <h3 className="text-lg font-bold mt-2">Order #1254</h3>
              <ul className="mt-2 space-y-1 text-sm">
                <li>• 2 x Chicken Burger</li>
                <li>• 1 x French Fries</li>
                <li>• 2 x Coca Cola</li>
              </ul>
              <div className="mt-3 bg-orange-50 text-orange-600 p-2 rounded-lg text-xs">⚠ No Onions</div>
              <button className="w-full mt-3 bg-orange-500 text-white py-2 rounded-lg text-sm font-semibold">
                START PREPARING
              </button>
            </div>
            {/* Additional orders can be mapped here */}
          </div>
        </div>

        {/* PREPARING COLUMN */}
        <div>
          <div className="bg-blue-500 text-white rounded-t-2xl p-2 flex justify-between items-center">
            <h2 className="text-base font-bold">PREPARING</h2>
            <span className="bg-white text-blue-500 px-2 py-0.5 rounded-full text-xs font-bold">3</span>
          </div>
          <div className="bg-white rounded-b-2xl p-3 shadow-sm space-y-3">
            <div className="border rounded-2xl p-3">
              <div className="flex justify-between items-center">
                <span className="bg-blue-500 text-white px-3 py-1 rounded-lg text-xs font-bold">Table 03</span>
                <div className="flex items-center gap-1 text-blue-500 text-xs">
                  <Clock size={12} /> 03:25
                </div>
              </div>
              <h3 className="text-lg font-bold mt-2">Order #1251</h3>
              <ul className="mt-2 space-y-1 text-sm">
                <li>• Chicken Biriyani</li>
                <li>• Raita</li>
                <li>• Pepsi</li>
              </ul>
              <div className="mt-3">
                <div className="flex justify-between text-xs">
                  <span>Progress</span>
                  <span>65%</span>
                </div>
                <div className="h-1.5 bg-gray-200 rounded-full mt-1">
                  <div className="h-1.5 w-2/3 bg-blue-500 rounded-full"></div>
                </div>
              </div>
              <button className="w-full mt-3 bg-blue-500 text-white py-2 rounded-lg text-sm font-semibold">
                MARK READY
              </button>
            </div>
          </div>
        </div>

        {/* READY COLUMN */}
        <div>
          <div className="bg-green-500 text-white rounded-t-2xl p-2 flex justify-between items-center">
            <h2 className="text-base font-bold">READY</h2>
            <span className="bg-white text-green-600 px-2 py-0.5 rounded-full text-xs font-bold">2</span>
          </div>
          <div className="bg-white rounded-b-2xl p-3 shadow-sm space-y-3">
            <div className="border rounded-2xl p-3">
              <div className="flex justify-between items-center">
                <span className="bg-green-500 text-white px-3 py-1 rounded-lg text-xs font-bold">Table 01</span>
                <span className="text-xs text-gray-500">12:35 PM</span>
              </div>
              <h3 className="text-lg font-bold mt-2">Order #1248</h3>
              <ul className="mt-2 space-y-1 text-sm">
                <li>• 2 x Veg Burger</li>
                <li>• 1 x French Fries</li>
                <li>• 2 x Sprite</li>
              </ul>
              <div className="mt-3 text-green-600 font-bold text-sm">✓ Ready to Serve</div>
            </div>

            {/* Notification card */}
            <div className="bg-green-50 rounded-2xl p-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Bell size={18} className="text-green-600" />
                <div>
                  <div className="text-green-600 font-semibold text-xs">NEW ORDER RECEIVED</div>
                  <div className="font-bold text-sm">Table 10 - Order #1257</div>
                </div>
              </div>
              <div className="text-xs">12:45 PM</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}