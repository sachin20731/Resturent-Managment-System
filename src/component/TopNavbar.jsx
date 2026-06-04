import { Bell, CalendarDays, UserCircle } from "lucide-react";

export default function TopNavbar() {
  const currentDate = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="h-20 bg-white border-b border-slate-200 shadow-sm flex items-center justify-between px-8">
      
      {/* Left */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500">
          Welcome back
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">
        
        {/* Date */}
        <div className="flex items-center gap-2 text-slate-600">
          <CalendarDays size={18} />
          <span>{currentDate}</span>
        </div>

        {/* Notification */}
        <button className="relative p-2 rounded-full hover:bg-slate-100">
          <Bell size={22} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* User */}
        <div className="flex items-center gap-3">
          <UserCircle size={42} />

          <div>
            <h3 className="font-semibold text-slate-800">
              Admin User
            </h3>

            <p className="text-sm text-green-600">
              Restaurant Manager
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}