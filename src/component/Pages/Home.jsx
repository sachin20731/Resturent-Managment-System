

import { ShieldCheck, Sparkles, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService.js";

export default function Home() {
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("ADMIN");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setLoading(true);
      const response = await loginUser(email, password);
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      const userRole = response.user.role;
      if (userRole === "ADMIN") navigate("/dashboard");
      else if (userRole === "WAITER") navigate("/orders");
      else if (userRole === "KITCHEN_STAFF") navigate("/kitchen");
      else if (userRole === "SCREEN") navigate("/display");
      else navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-auto bg-gradient-to-br from-gray-900 to-green-950 font-sans antialiased">
      {/* Background Image */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1800')" }}
      />
      {/* Overlay */}
      <div className="fixed inset-0 bg-gradient-to-r from-black/70 via-green-900/60 to-black/40 backdrop-blur-[2px]" />

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-3 sm:p-4 md:p-6">
        <div className="grid w-full max-w-6xl overflow-hidden rounded-2xl sm:rounded-3xl bg-white/10 shadow-2xl backdrop-blur-xl lg:grid-cols-2">
          {/* LEFT SIDE - hidden on tablet, shown on desktop */}
          <div className="hidden lg:flex flex-col justify-between p-6 xl:p-10 text-white">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 xl:h-14 xl:w-14 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-2xl xl:text-3xl shadow-lg">
                  🍽️
                </div>
                <div>
                  <h1 className="text-2xl xl:text-3xl font-bold">GreenBite</h1>
                  <p className="text-emerald-200 text-xs xl:text-sm">Restaurant POS System</p>
                </div>
              </div>
              <div className="my-5 h-px w-12 bg-emerald-400/50"></div>
              <h2 className="text-3xl xl:text-4xl font-bold leading-tight">
                Manage Your
                <br />
                Restaurant
                <br />
                <span className="text-emerald-300">Smarter</span>
              </h2>
              <p className="mt-3 text-sm text-gray-200 max-w-lg">
                Complete restaurant management solution for table management,
                kitchen display, waiter ordering, billing and reporting.
              </p>
            </div>
          </div>

          {/* RIGHT SIDE - full width on tablet, scaled for small screens */}
          <div className="p-5 sm:p-6 md:p-8">
            <div className="mx-auto w-full max-w-md">
              {/* Mobile/Tablet Logo */}
              <div className="mb-6 text-center lg:hidden">
                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-3xl shadow-md">
                  🍽️
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white">GreenBite POS</h2>
              </div>

              {/* Secure Login Badge */}
              <div className="mb-5 flex justify-end">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1.5 text-xs text-emerald-100 backdrop-blur-sm">
                  <ShieldCheck size={12} />
                  Secure Login
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white">Welcome Back</h3>
              <p className="mb-5 text-gray-300 text-sm">Sign in to your account</p>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                {/* Email Input */}
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@greenbite.com"
                    className="w-full rounded-xl border border-white/20 bg-white/10 py-2.5 pl-4 pr-3 text-sm text-white placeholder:text-gray-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>

                {/* Password Input with toggle */}
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-white/20 bg-white/10 py-2.5 pl-4 pr-10 text-sm text-white placeholder:text-gray-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {/* Role Dropdown */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-200">Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 appearance-none"
                  >
                    <option value="ADMIN" className="bg-gray-800">ADMIN</option>
                    <option value="KITCHEN_STAFF" className="bg-gray-800">KITCHEN_STAFF</option>
                    <option value="WAITER" className="bg-gray-800">WAITER</option>
                    <option value="SCREEN" className="bg-gray-800">SCREEN</option>
                  </select>
                </div>

                {/* Remember & Forgot */}
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <label className="flex items-center gap-1.5 text-gray-300">
                    <input type="checkbox" className="w-3.5 h-3.5 accent-emerald-500" />
                    Remember Me
                  </label>
                  <button type="button" className="text-emerald-300 hover:text-emerald-200">
                    Forgot Password?
                  </button>
                </div>

                {/* Sign In Button */}
                <button
                  type="button"
                  onClick={handleLogin}
                  disabled={loading}
                  className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 py-3 font-semibold text-white transition-all hover:shadow-lg hover:shadow-emerald-500/30 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <span className="relative z-10 flex items-center justify-center gap-1.5 text-sm">
                    {loading ? "Signing In..." : "Sign In"}
                    <Sparkles size={14} className="transition-transform group-hover:rotate-12" />
                  </span>
                </button>
              </form>

              <p className="mt-6 text-center text-xs text-gray-400">
                Need help?{" "}
                <button className="text-emerald-300 hover:text-emerald-200">Contact Support</button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}