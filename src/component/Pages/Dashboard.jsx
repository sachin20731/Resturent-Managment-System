import {
  DollarSign,
  ShoppingBag,
  Users,
  Armchair,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  // Hardcoded sales data (weekly)
  const salesData = [
    { name: "Mon", revenue: 12500, orders: 42 },
    { name: "Tue", revenue: 14800, orders: 51 },
    { name: "Wed", revenue: 13200, orders: 46 },
    { name: "Thu", revenue: 16700, orders: 58 },
    { name: "Fri", revenue: 18900, orders: 67 },
    { name: "Sat", revenue: 21500, orders: 79 },
    { name: "Sun", revenue: 19800, orders: 72 },
  ];

  // Hardcoded order status distribution
  const orderStatusData = [
    { name: "Pending", value: 12, color: "#f97316" },
    { name: "Cooking", value: 8, color: "#3b82f6" },
    { name: "Ready", value: 5, color: "#22c55e" },
    { name: "Served", value: 24, color: "#a855f7" },
  ];

  // Hardcoded top selling items
  const topItems = [
    { name: "Chicken Fried Rice", qty: 120 },
    { name: "Burger Combo", qty: 95 },
    { name: "Coke", qty: 80 },
    { name: "Paneer Tikka", qty: 65 },
  ];

  // Hardcoded recent orders
  const recentOrders = [
    { id: "#1001", table: "Table 5", amount: 2500 },
    { id: "#1002", table: "Table 2", amount: 1800 },
    { id: "#1003", table: "Takeaway", amount: 3200 },
    { id: "#1004", table: "Table 8", amount: 2100 },
  ];

  const cards = [
    { title: "Today's Revenue", value: "Rs. 125,000", icon: DollarSign, color: "text-green-600", bg: "bg-green-100" },
    { title: "Orders Today", value: "156", icon: ShoppingBag, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "Customers", value: "98", icon: Users, color: "text-purple-600", bg: "bg-purple-100" },
    { title: "Active Tables", value: "18 / 25", icon: Armchair, color: "text-orange-600", bg: "bg-orange-100" },
  ];

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-slate-500 text-sm">{card.title}</p>
                  <h2 className="text-2xl font-bold mt-2">{card.value}</h2>
                </div>
                <div className={`${card.bg} p-3 rounded-xl`}>
                  <Icon className={card.color} size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle Section - Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Sales Overview - Line Chart + Bar Chart combined */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-lg mb-4">Sales Overview</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{ backgroundColor: "white", borderRadius: "0.5rem" }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue (Rs.)"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={{ fill: "#22c55e" }}
                />
                <Line
                  type="monotone"
                  dataKey="orders"
                  name="Orders"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Status - Pie Chart */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-lg mb-4">Order Status Distribution</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {orderStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {orderStatusData.map((status) => (
              <div key={status.name} className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: status.color }} />
                <span className="text-xs text-gray-600">{status.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Top Selling Items - Bar Chart */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-lg mb-4">Top Selling Items</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topItems} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" stroke="#6b7280" />
                <YAxis type="category" dataKey="name" stroke="#6b7280" width={100} />
                <Tooltip />
                <Bar dataKey="qty" fill="#f97316" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders with nicer styling */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-lg mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {recentOrders.map((order, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-gray-100 pb-3 last:border-0">
                <div>
                  <span className="font-medium text-gray-800">{order.id}</span>
                  <span className="text-gray-500 text-sm ml-2">{order.table}</span>
                </div>
                <span className="font-semibold text-green-600">Rs. {order.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
          <button className="mt-4 w-full py-2 text-center text-sm text-green-600 hover:text-green-700 font-medium">
            View All Orders →
          </button>
        </div>
      </div>
    </div>
  );
}