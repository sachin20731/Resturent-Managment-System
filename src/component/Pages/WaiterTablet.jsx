import { useState } from "react";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";

// Mock data – replace with your real categories and menu items
const CATEGORIES = [
  { id: 1, name: "Burgers", icon: "🍔" },
  { id: 2, name: "Pizza", icon: "🍕" },
  { id: 3, name: "Rice Dishes", icon: "🍚" },
  { id: 4, name: "Drinks", icon: "🥤" },
];

const MENU_ITEMS = [
  { id: 1, name: "Chicken Burger", price: 1200, category: "Burgers" },
  { id: 2, name: "Beef Burger", price: 1500, category: "Burgers" },
  { id: 3, name: "Cheese Burger", price: 1300, category: "Burgers" },
  { id: 4, name: "Margherita Pizza", price: 1800, category: "Pizza" },
  { id: 5, name: "Pepperoni Pizza", price: 2200, category: "Pizza" },
  { id: 6, name: "Chicken Fried Rice", price: 1400, category: "Rice Dishes" },
  { id: 7, name: "Coke", price: 300, category: "Drinks" },
  { id: 8, name: "Orange Juice", price: 400, category: "Drinks" },
];

// Table numbers (1–8, can be any range)
const TABLES = Array.from({ length: 8 }, (_, i) => ({ id: i + 1, number: i + 1 }));

export default function WaiterTablet() {
  const [selectedTable, setSelectedTable] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]?.name || "");
  const [cart, setCart] = useState({}); // { itemId: { item, quantity } }

  // Filter items by selected category
  const filteredItems = MENU_ITEMS.filter(
    (item) => item.category === selectedCategory
  );

  // Add item to cart
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          item,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      };
    });
  };

  // Update quantity (increment/decrement)
  const updateQuantity = (itemId, delta) => {
    setCart((prev) => {
      const newQty = (prev[itemId]?.quantity || 0) + delta;
      if (newQty <= 0) {
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      return {
        ...prev,
        [itemId]: { ...prev[itemId], quantity: newQty },
      };
    });
  };

  // Remove item entirely
  const removeItem = (itemId) => {
    setCart((prev) => {
      const { [itemId]: _, ...rest } = prev;
      return rest;
    });
  };

  // Calculate total
  const cartTotal = Object.values(cart).reduce(
    (sum, { item, quantity }) => sum + item.price * quantity,
    0
  );

  // Clear cart after order is sent
  const sendOrder = () => {
    if (Object.keys(cart).length === 0) {
      alert("Cart is empty");
      return;
    }
    alert(`Order for Table ${selectedTable} has been sent to the kitchen!`);
    setCart({});   // clear cart
    // optionally reset table selection or keep it
  };

  // If no table selected – show table selection screen
  if (!selectedTable) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Select a Table</h1>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {TABLES.map((table) => (
            <button
              key={table.id}
              onClick={() => setSelectedTable(table.number)}
              className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition hover:bg-green-50 border-2 border-transparent hover:border-green-500"
            >
              <div className="text-4xl mb-2">🍽️</div>
              <div className="text-xl font-bold">Table {table.number}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Main ordering interface (table selected)
  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
      {/* Header with table info and back button */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <button
            onClick={() => setSelectedTable(null)}
            className="text-gray-500 hover:text-gray-700 mb-2 flex items-center gap-1"
          >
            ← Back to Tables
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Table {selectedTable}</h1>
        </div>
        <div className="bg-white px-5 py-3 rounded-xl shadow-sm flex items-center gap-3">
          <ShoppingBag size={24} className="text-green-600" />
          <span className="text-lg font-semibold">
            Total: Rs. {cartTotal.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left side: Categories + Menu Items */}
        <div className="flex-1">
          {/* Category tiles – horizontal scroll on mobile, grid on tablet+ */}
          <div className="overflow-x-auto pb-2 mb-6">
            <div className="flex gap-3 min-w-max">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`flex flex-col items-center px-5 py-3 rounded-2xl transition ${
                    selectedCategory === cat.name
                      ? "bg-green-600 text-white shadow-md"
                      : "bg-white text-gray-700 hover:bg-green-50 border border-gray-200"
                  }`}
                >
                  <span className="text-2xl">{cat.icon}</span>
                  <span className="text-sm font-medium mt-1">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Menu items grid */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="text-xl font-bold text-gray-800 mb-4">{selectedCategory}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
                >
                  <div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-green-600 font-bold">Rs. {item.price}</p>
                  </div>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-green-600 text-white p-2 rounded-full hover:bg-green-700 transition"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              ))}
            </div>
            {filteredItems.length === 0 && (
              <p className="text-center text-gray-400 py-8">No items in this category</p>
            )}
          </div>
        </div>

        {/* Right side: Cart (Order Summary) */}
        <div className="lg:w-96 bg-white rounded-2xl shadow-sm p-5 h-fit sticky top-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <ShoppingBag size={20} /> Current Order
          </h2>
          {Object.keys(cart).length === 0 ? (
            <p className="text-gray-400 text-center py-10">Cart is empty</p>
          ) : (
            <>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {Object.values(cart).map(({ item, quantity }) => (
                  <div key={item.id} className="flex justify-between items-center border-b pb-2">
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-500">Rs. {item.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 bg-gray-200 rounded-full hover:bg-gray-300"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-6 text-center">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 bg-gray-200 rounded-full hover:bg-gray-300"
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1 text-red-500 hover:bg-red-50 rounded-full"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-3 border-t">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>Rs. {cartTotal.toLocaleString()}</span>
                </div>
                <button
                  onClick={sendOrder}
                  className="w-full mt-4 bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition"
                >
                  Send Order 🧾
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}