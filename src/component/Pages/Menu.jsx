// import {
//   Search,
//   Plus,
//   Filter,
//   Pencil,
//   Trash2,
// } from "lucide-react";

// export default function Menu() {
//   const categories = [
//     { id: 1, name: "Burgers", icon: "🍔", count: 8 },
//     { id: 2, name: "Pizza", icon: "🍕", count: 6 },
//     { id: 3, name: "Rice Dishes", icon: "🍚", count: 7 },
//     { id: 4, name: "Drinks", icon: "🥤", count: 10 },
//     { id: 5, name: "Desserts", icon: "🍰", count: 5 },
//     { id: 6, name: "Starters", icon: "🥟", count: 6 },
//   ];

//   const burgerItems = [
//     {
//       id: 1,
//       name: "Chicken Burger",
//       price: 1200,
//       image:
//         "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
//     },
//     {
//       id: 2,
//       name: "Beef Burger",
//       price: 1500,
//       image:
//         "https://images.unsplash.com/photo-1550547660-d9450f859349",
//     },
//     {
//       id: 3,
//       name: "Cheese Burger",
//       price: 1300,
//       image:
//         "https://images.unsplash.com/photo-1571091718767-18b5b1457add",
//     },
//     {
//       id: 4,
//       name: "Zinger Burger",
//       price: 1400,
//       image:
//         "https://images.unsplash.com/photo-1586190848861-99aa4a171e90",
//     },
//   ];

//   return (
//     <div className="p-6 space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-4xl font-bold">
//           Menu Management
//         </h1>

//         <div className="flex gap-3">
//           <div className="relative">
//             <Search
//               size={18}
//               className="absolute left-4 top-4 text-gray-400"
//             />

//             <input
//               type="text"
//               placeholder="Search items..."
//               className="pl-12 pr-4 py-3 w-80 border rounded-xl outline-none"
//             />
//           </div>

//           <button className="bg-green-600 hover:bg-green-700 text-white px-5 rounded-xl flex items-center gap-2">
//             <Plus size={18} />
//             Add Category
//           </button>

//           <button className="bg-green-600 hover:bg-green-700 text-white px-5 rounded-xl flex items-center gap-2">
//             <Plus size={18} />
//             Add Item
//           </button>

//           <button className="bg-white border px-4 rounded-xl">
//             <Filter size={20} />
//           </button>
//         </div>
//       </div>

//       {/* Category Tiles */}
//       <div className="grid grid-cols-6 gap-4">
//         {categories.map((category) => (
//           <div
//             key={category.id}
//             className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md cursor-pointer transition"
//           >
//             <div className="text-4xl">
//               {category.icon}
//             </div>

//             <h3 className="font-bold mt-2">
//               {category.name}
//             </h3>

//             <p className="text-sm text-gray-500">
//               {category.count} Items
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* Burgers Section */}
//       <div className="bg-white rounded-3xl p-6 shadow-sm">
//         <div className="flex justify-between items-center mb-5">
//           <h2 className="text-3xl font-bold">
//             🍔 Burgers
//           </h2>

//           <button className="text-green-600 font-semibold">
//             View All →
//           </button>
//         </div>

//         <div className="grid grid-cols-4 gap-5">
//           {burgerItems.map((item) => (
//             <div
//               key={item.id}
//               className="border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
//             >
//               <div className="relative">
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="w-full h-48 object-cover"
//                 />

//                 <span className="absolute top-3 right-3 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
//                   Available
//                 </span>
//               </div>

//               <div className="p-4">
//                 <h3 className="font-bold text-lg">
//                   {item.name}
//                 </h3>

//                 <p className="text-green-600 font-bold text-xl mt-2">
//                   Rs. {item.price}
//                 </p>

//                 <div className="flex gap-2 mt-4">
//                   <button className="flex-1 bg-green-100 text-green-700 py-2 rounded-xl flex justify-center items-center gap-2">
//                     <Pencil size={16} />
//                     Edit
//                   </button>

//                   <button className="w-12 bg-red-100 text-red-600 rounded-xl flex justify-center items-center">
//                     <Trash2 size={18} />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Pizza Section */}
//       <div className="bg-white rounded-3xl p-6 shadow-sm">
//         <div className="flex justify-between items-center mb-5">
//           <h2 className="text-3xl font-bold">
//             🍕 Pizza
//           </h2>

//           <button className="text-green-600 font-semibold">
//             View All →
//           </button>
//         </div>

//         <div className="text-center text-gray-400 py-10">
//           Pizza Items Here...
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import {
  Search,
  Plus,
  Filter,
  Pencil,
  Trash2,
} from "lucide-react";

import CategoryModal from "../CategoryModal";
import MenuItemModal from "../MenuItemModal";

export default function Menu() {
  const [categories, setCategories] = useState([
    { id: 1, name: "Burgers", icon: "🍔", count: 4 },
    { id: 2, name: "Pizza", icon: "🍕", count: 2 },
    { id: 3, name: "Rice Dishes", icon: "🍚", count: 3 },
    { id: 4, name: "Drinks", icon: "🥤", count: 5 },
  ]);

  const [menuItems, setMenuItems] = useState([
    {
      id: 1,
      name: "Chicken Burger",
      price: 1200,
      category: "Burgers",
      available: "Available",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    },
    {
      id: 2,
      name: "Beef Burger",
      price: 1500,
      category: "Burgers",
      available: "Available",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    },
    {
      id: 3,
      name: "Cheese Burger",
      price: 1300,
      category: "Burgers",
      available: "Available",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add",
    },
  ]);

  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showItemModal, setShowItemModal] = useState(false);
  const [isEditCategory, setIsEditCategory] = useState(false);
  const [isEditItem, setIsEditItem] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [categoryForm, setCategoryForm] = useState({
    id: null,
    name: "",
    icon: "",
  });

  const [itemForm, setItemForm] = useState({
    id: null,
    name: "",
    description: "",
    price: "",
    category: "",
    available: "Available",
    image: null,
    imagePreview: "",
  });

  // Filter items based on search and category
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const saveCategory = () => {
    if (!categoryForm.name) return;
    if (isEditCategory) {
      setCategories(
        categories.map((cat) =>
          cat.id === categoryForm.id
            ? { ...cat, name: categoryForm.name, icon: categoryForm.icon }
            : cat
        )
      );
    } else {
      setCategories([
        ...categories,
        { id: Date.now(), name: categoryForm.name, icon: categoryForm.icon, count: 0 },
      ]);
    }
    setShowCategoryModal(false);
  };

  const saveItem = () => {
    if (!itemForm.name) return;
    const imageUrl = itemForm.imagePreview || "https://via.placeholder.com/300";
    if (isEditItem) {
      setMenuItems(
        menuItems.map((item) =>
          item.id === itemForm.id ? { ...item, ...itemForm, image: imageUrl } : item
        )
      );
    } else {
      setMenuItems([
        ...menuItems,
        {
          id: Date.now(),
          name: itemForm.name,
          price: itemForm.price,
          category: itemForm.category,
          available: itemForm.available,
          image: imageUrl,
        },
      ]);
    }
    setShowItemModal(false);
  };

  const deleteCategory = (id) => {
    if (window.confirm("Delete category?")) {
      setCategories(categories.filter((category) => category.id !== id));
    }
  };

  const deleteItem = (id) => {
    if (window.confirm("Delete item?")) {
      setMenuItems(menuItems.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header - responsive wrap */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Menu Management</h1>
        
        <div className="flex flex-wrap gap-3 w-full lg:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 w-full sm:w-80 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/30 focus:border-green-500 outline-none bg-white"
            />
          </div>
          
          <button
            onClick={() => {
              setIsEditCategory(false);
              setCategoryForm({ id: null, name: "", icon: "" });
              setShowCategoryModal(true);
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition"
          >
            <Plus size={18} /> Add Category
          </button>
          
          <button
            onClick={() => {
              setIsEditItem(false);
              setItemForm({
                id: null,
                name: "",
                description: "",
                price: "",
                category: "",
                available: "Available",
                image: null,
                imagePreview: "",
              });
              setShowItemModal(true);
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition"
          >
            <Plus size={18} /> Add Item
          </button>
          
          <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl shadow-sm hover:bg-gray-50 transition">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Categories - responsive grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {categories.map((category) => (
          <div key={category.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="text-3xl sm:text-4xl">{category.icon}</div>
            <h3 className="font-bold mt-2 text-gray-800">{category.name}</h3>
            <p className="text-sm text-gray-500">{category.count} Items</p>
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => {
                  setIsEditCategory(true);
                  setCategoryForm({
                    id: category.id,
                    name: category.name,
                    icon: category.icon,
                  });
                  setShowCategoryModal(true);
                }}
                className="flex-1 bg-green-100 text-green-700 py-2 rounded-xl text-sm font-medium hover:bg-green-200 transition"
              >
                Edit
              </button>
              <button
                onClick={() => deleteCategory(category.id)}
                className="w-10 bg-red-100 text-red-600 rounded-xl hover:bg-red-200 transition flex items-center justify-center"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Menu Items Section */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Menu Items</h2>
          
          {/* Category filter chips */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
                selectedCategory === "all"
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
                  selectedCategory === cat.name
                    ? "bg-green-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Items - responsive grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 text-gray-400">No menu items found</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item) => (
              <div key={item.id} className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition bg-white">
                <div className="relative">
                  <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                  <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${
                    item.available === "Available" 
                      ? "bg-green-100 text-green-700" 
                      : "bg-red-100 text-red-700"
                  }`}>
                    {item.available}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                  <p className="text-gray-500 text-sm">{item.category}</p>
                  <p className="text-green-600 font-bold text-xl mt-2">Rs. {item.price}</p>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => {
                        setIsEditItem(true);
                        setItemForm({
                          id: item.id,
                          name: item.name,
                          price: item.price,
                          category: item.category,
                          available: item.available,
                          description: item.description || "",
                          imagePreview: item.image,
                        });
                        setShowItemModal(true);
                      }}
                      className="flex-1 bg-green-100 text-green-700 py-2 rounded-xl flex justify-center items-center gap-2 hover:bg-green-200 transition"
                    >
                      <Pencil size={16} /> Edit
                    </button>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="w-12 bg-red-100 text-red-600 rounded-xl flex justify-center items-center hover:bg-red-200 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <CategoryModal
        isOpen={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        formData={categoryForm}
        setFormData={setCategoryForm}
        isEdit={isEditCategory}
        onSave={saveCategory}
      />

      <MenuItemModal
        isOpen={showItemModal}
        onClose={() => setShowItemModal(false)}
        formData={itemForm}
        setFormData={setItemForm}
        isEdit={isEditItem}
        categories={categories}
        onSave={saveItem}
      />
    </div>
  );
}