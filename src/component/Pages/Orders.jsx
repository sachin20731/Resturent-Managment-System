// const columns = [
//   {
//     title: "New Orders",
//     color: "border-orange-500",
//     count: 12,
//     orders: [
//       {
//         table: "Table 02",
//         orderNo: "#1007",
//         total: "Rs. 2,500",
//         items: 3,
//       },
//       {
//         table: "Table 03",
//         orderNo: "#1008",
//         total: "Rs. 1,450",
//         items: 2,
//       },
//     ],
//   },
//   {
//     title: "Approved",
//     color: "border-yellow-500",
//     count: 8,
//     orders: [],
//   },
//   {
//     title: "Cooking",
//     color: "border-blue-500",
//     count: 6,
//     orders: [],
//   },
//   {
//     title: "Ready",
//     color: "border-green-500",
//     count: 5,
//     orders: [],
//   },
//   {
//     title: "Served",
//     color: "border-purple-500",
//     count: 24,
//     orders: [],
//   },
// ];

// export default function Orders() {
//   return (
//     <div className="h-full">

//       {/* Header */}
//       <div className="flex justify-between items-center mb-6">
//         <div>
//           <h1 className="text-3xl font-bold">
//             Orders Management
//           </h1>

//           <p className="text-slate-500">
//             Manage restaurant orders
//           </p>
//         </div>

//         <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl">
//           + New Order
//         </button>
//       </div>

//       {/* Search */}
//       <div className="bg-white p-4 rounded-2xl shadow-sm mb-6">
//         <input
//           type="text"
//           placeholder="Search order..."
//           className="w-full border rounded-xl px-4 py-3 outline-none"
//         />
//       </div>

//       {/* Kanban Board */}
//       <div className="grid grid-cols-5 gap-4">

//         {columns.map((column) => (
//           <div
//             key={column.title}
//             className="bg-white rounded-2xl shadow-sm p-4"
//           >
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="font-bold">
//                 {column.title}
//               </h2>

//               <span className="bg-slate-100 px-2 py-1 rounded-lg text-sm">
//                 {column.count}
//               </span>
//             </div>

//             <div className="space-y-4">

//               {column.orders.map((order) => (
//                 <div
//                   key={order.orderNo}
//                   className={`border-l-4 ${column.color} bg-slate-50 rounded-xl p-4 cursor-pointer hover:shadow-md transition`}
//                 >
//                   <div className="flex justify-between">
//                     <h3 className="font-bold">
//                       {order.table}
//                     </h3>

//                     <span className="text-sm text-slate-500">
//                       {order.orderNo}
//                     </span>
//                   </div>

//                   <p className="text-sm text-slate-600 mt-2">
//                     {order.items} Items
//                   </p>

//                   <p className="font-semibold text-green-600 mt-3">
//                     {order.total}
//                   </p>

//                   <button className="mt-3 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
//                     View Order
//                   </button>
//                 </div>
//               ))}

//             </div>
//           </div>
//         ))}

//       </div>
//     </div>
//   );
// }



import { useState } from "react";

export default function Orders() {
  const [columns, setColumns] = useState([
    {
      title: "New Orders",
      color: "border-orange-500",
      orders: [
        {
          id: 1,
          table: "Table 02",
          orderNo: "#1007",
          total: "Rs. 2500",
          items: 3,
        },
        {
          id: 2,
          table: "Table 03",
          orderNo: "#1008",
          total: "Rs. 1450",
          items: 2,
        },
      ],
    },
    {
      title: "Cooking",
      color: "border-blue-500",
      orders: [],
    },
    {
      title: "Ready",
      color: "border-green-500",
      orders: [],
    },
    {
      title: "Served",
      color: "border-purple-500",
      orders: [],
    },
    {
      title: "Completed",
      color: "border-emerald-500",
      orders: [],
    },
  ]);

  const approveOrder = (order) => {
    setColumns((prev) => {
      const updated = prev.map((col) => ({
        ...col,
        orders: [...col.orders],
      }));

      updated[0].orders = updated[0].orders.filter(
        (o) => o.id !== order.id
      );

      updated[1].orders.push({
        ...order,
        cookingStarted: false,
      });

      return updated;
    });
  };

  const startCooking = (orderId) => {
    setColumns((prev) =>
      prev.map((column, index) => {
        if (index !== 1) return column;

        return {
          ...column,
          orders: column.orders.map((o) =>
            o.id === orderId
              ? { ...o, cookingStarted: true }
              : o
          ),
        };
      })
    );
  };

  const moveToNext = (order, currentIndex) => {
    setColumns((prev) => {
      const updated = prev.map((col) => ({
        ...col,
        orders: [...col.orders],
      }));

      updated[currentIndex].orders =
        updated[currentIndex].orders.filter(
          (o) => o.id !== order.id
        );

      updated[currentIndex + 1].orders.push({
        ...order,
      });

      return updated;
    });
  };

  return (
    <div className="h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">
            Orders Management
          </h1>

          <p className="text-slate-500">
            Restaurant Live Order Tracking
          </p>
        </div>

        <button className="bg-green-600 text-white px-5 py-3 rounded-xl">
          + New Order
        </button>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {columns.map((column, columnIndex) => (
          <div
            key={column.title}
            className="bg-white rounded-2xl shadow-sm p-4"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold">
                {column.title}
              </h2>

              <span className="bg-slate-100 px-2 py-1 rounded-lg text-sm">
                {column.orders.length}
              </span>
            </div>

            <div className="space-y-4">
              {column.orders.map((order) => (
                <div
                  key={order.id}
                  className={`border-l-4 ${column.color} bg-slate-50 rounded-xl p-4`}
                >
                  <div className="flex justify-between">
                    <h3 className="font-bold">
                      {order.table}
                    </h3>

                    <span className="text-sm text-slate-500">
                      {order.orderNo}
                    </span>
                  </div>

                  <p className="mt-2 text-sm">
                    {order.items} Items
                  </p>

                  <p className="mt-2 font-semibold text-green-600">
                    {order.total}
                  </p>

                  {/* NEW ORDERS */}
                  {column.title === "New Orders" && (
                    <div className="flex gap-2 mt-4">
                      <button className="flex-1 bg-slate-700 text-white py-2 rounded-lg">
                        View
                      </button>

                      <button
                        onClick={() => approveOrder(order)}
                        className="flex-1 bg-green-600 text-white py-2 rounded-lg"
                      >
                        Approve
                      </button>
                    </div>
                  )}

                  {/* COOKING */}
                  {column.title === "Cooking" && (
                    <div className="mt-4">
                      {!order.cookingStarted ? (
                        <>
                          <div className="text-center text-orange-600 font-medium mb-2">
                            Waiting To Start
                          </div>

                          <button
                            onClick={() =>
                              startCooking(order.id)
                            }
                            className="w-full bg-blue-600 text-white py-2 rounded-lg"
                          >
                            Start Cooking
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="text-center text-blue-600 font-medium mb-2">
                            Cooking...
                          </div>

                          <button
                            onClick={() =>
                              moveToNext(order, columnIndex)
                            }
                            className="w-full bg-green-600 text-white py-2 rounded-lg"
                          >
                            Ready
                          </button>
                        </>
                      )}
                    </div>
                  )}

                  {/* READY */}
                  {column.title === "Ready" && (
                    <button
                      onClick={() =>
                        moveToNext(order, columnIndex)
                      }
                      className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg"
                    >
                      Serve
                    </button>
                  )}

                  {/* SERVED */}
                  {column.title === "Served" && (
                    <button
                      onClick={() =>
                        moveToNext(order, columnIndex)
                      }
                      className="mt-4 w-full bg-emerald-600 text-white py-2 rounded-lg"
                    >
                      Paid
                    </button>
                  )}

                  {/* COMPLETED */}
                  {column.title === "Completed" && (
                    <div className="mt-4 text-center text-green-700 font-semibold">
                      ✓ Completed
                    </div>
                  )}
                </div>
              ))}

              {column.orders.length === 0 && (
                <div className="text-center text-slate-400 py-8">
                  No Orders
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}