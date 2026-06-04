import {
  Search,
  Plus,
  Filter,
  Pencil,
  Trash2,
} from "lucide-react";

export default function Menu() {
  const categories = [
    { id: 1, name: "Burgers", icon: "🍔", count: 8 },
    { id: 2, name: "Pizza", icon: "🍕", count: 6 },
    { id: 3, name: "Rice Dishes", icon: "🍚", count: 7 },
    { id: 4, name: "Drinks", icon: "🥤", count: 10 },
    { id: 5, name: "Desserts", icon: "🍰", count: 5 },
    { id: 6, name: "Starters", icon: "🥟", count: 6 },
  ];

  const burgerItems = [
    {
      id: 1,
      name: "Chicken Burger",
      price: 1200,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    },
    {
      id: 2,
      name: "Beef Burger",
      price: 1500,
      image:
        "https://images.unsplash.com/photo-1550547660-d9450f859349",
    },
    {
      id: 3,
      name: "Cheese Burger",
      price: 1300,
      image:
        "https://images.unsplash.com/photo-1571091718767-18b5b1457add",
    },
    {
      id: 4,
      name: "Zinger Burger",
      price: 1400,
      image:
        "https://images.unsplash.com/photo-1586190848861-99aa4a171e90",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">
          Menu Management
        </h1>

        <div className="flex gap-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-4 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search items..."
              className="pl-12 pr-4 py-3 w-80 border rounded-xl outline-none"
            />
          </div>

          <button className="bg-green-600 hover:bg-green-700 text-white px-5 rounded-xl flex items-center gap-2">
            <Plus size={18} />
            Add Category
          </button>

          <button className="bg-green-600 hover:bg-green-700 text-white px-5 rounded-xl flex items-center gap-2">
            <Plus size={18} />
            Add Item
          </button>

          <button className="bg-white border px-4 rounded-xl">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Category Tiles */}
      <div className="grid grid-cols-6 gap-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md cursor-pointer transition"
          >
            <div className="text-4xl">
              {category.icon}
            </div>

            <h3 className="font-bold mt-2">
              {category.name}
            </h3>

            <p className="text-sm text-gray-500">
              {category.count} Items
            </p>
          </div>
        ))}
      </div>

      {/* Burgers Section */}
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-3xl font-bold">
            🍔 Burgers
          </h2>

          <button className="text-green-600 font-semibold">
            View All →
          </button>
        </div>

        <div className="grid grid-cols-4 gap-5">
          {burgerItems.map((item) => (
            <div
              key={item.id}
              className="border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />

                <span className="absolute top-3 right-3 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                  Available
                </span>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-lg">
                  {item.name}
                </h3>

                <p className="text-green-600 font-bold text-xl mt-2">
                  Rs. {item.price}
                </p>

                <div className="flex gap-2 mt-4">
                  <button className="flex-1 bg-green-100 text-green-700 py-2 rounded-xl flex justify-center items-center gap-2">
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button className="w-12 bg-red-100 text-red-600 rounded-xl flex justify-center items-center">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pizza Section */}
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-3xl font-bold">
            🍕 Pizza
          </h2>

          <button className="text-green-600 font-semibold">
            View All →
          </button>
        </div>

        <div className="text-center text-gray-400 py-10">
          Pizza Items Here...
        </div>
      </div>
    </div>
  );
}