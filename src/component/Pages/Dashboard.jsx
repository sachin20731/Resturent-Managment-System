import {
  DollarSign,
  ShoppingBag,
  Users,
  Armchair,
} from "lucide-react";

export default function Dashboard() {
  const cards = [
    {
      title: "Today's Revenue",
      value: "Rs. 125,000",
      icon: DollarSign,
    },
    {
      title: "Orders Today",
      value: "156",
      icon: ShoppingBag,
    },
    {
      title: "Customers",
      value: "98",
      icon: Users,
    },
    {
      title: "Active Tables",
      value: "18 / 25",
      icon: Armchair,
    },
  ];

  return (
    <div className="space-y-6">

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-slate-500 text-sm">
                    {card.title}
                  </p>

                  <h2 className="text-2xl font-bold mt-2">
                    {card.value}
                  </h2>
                </div>

                <div className="bg-green-100 p-3 rounded-xl">
                  <Icon className="text-green-600" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Sales Chart */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-lg mb-4">
            Sales Overview
          </h2>

          <div className="h-72 flex items-center justify-center bg-slate-50 rounded-xl">
            Chart Here
          </div>
        </div>

        {/* Order Status */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-lg mb-4">
            Order Status
          </h2>

          <div className="space-y-4">
            <div className="flex justify-between">
              <span>Pending</span>
              <span className="font-semibold text-orange-500">
                12
              </span>
            </div>

            <div className="flex justify-between">
              <span>Cooking</span>
              <span className="font-semibold text-blue-500">
                8
              </span>
            </div>

            <div className="flex justify-between">
              <span>Ready</span>
              <span className="font-semibold text-green-500">
                5
              </span>
            </div>

            <div className="flex justify-between">
              <span>Served</span>
              <span className="font-semibold text-purple-500">
                24
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Top Selling */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-lg mb-4">
            Top Selling Items
          </h2>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Chicken Fried Rice</span>
              <span>120</span>
            </div>

            <div className="flex justify-between">
              <span>Burger Combo</span>
              <span>95</span>
            </div>

            <div className="flex justify-between">
              <span>Coke</span>
              <span>80</span>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-lg mb-4">
            Recent Orders
          </h2>

          <div className="space-y-3">
            <div>#1001 - Table 5 - Rs.2500</div>
            <div>#1002 - Table 2 - Rs.1800</div>
            <div>#1003 - Takeaway - Rs.3200</div>
          </div>
        </div>
      </div>
    </div>
  );
}