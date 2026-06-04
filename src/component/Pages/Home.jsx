// import { Eye, EyeOff, Mail, Lock, ShieldCheck, Sparkles } from "lucide-react";
// import { useState } from "react";

// export default function Home() {
//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <div className="relative min-h-screen w-full overflow-auto bg-gradient-to-br from-gray-900 to-green-950 font-sans antialiased">

//       {/* Background Image with Overlay */}
//       <div
//         className="fixed inset-0 bg-cover bg-center bg-no-repeat"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1800')",
//         }}
//       />
//       <div className="fixed inset-0 bg-gradient-to-r from-black/70 via-green-900/60 to-black/40 backdrop-blur-[2px]" />

//       {/* Main Container */}
//       <div className="relative z-10 flex min-h-screen items-center justify-center p-4 sm:p-6 lg:p-8">
//         <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl bg-white/10 shadow-2xl backdrop-blur-xl lg:grid-cols-2">

//           {/* LEFT PANEL – Brand & Features */}
//           <div className="hidden p-8 text-white lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
//             <div>
//               <div className="mb-8 flex items-center gap-3">
//                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-3xl shadow-lg">
//                   🍽️
//                 </div>
//                 <div>
//                   <h1 className="text-3xl font-bold tracking-tight">GreenBite</h1>
//                   <p className="text-sm text-emerald-200">Restaurant POS</p>
//                 </div>
//               </div>

//               <div className="my-8 h-px w-12 bg-emerald-400/50" />

//               <h2 className="text-4xl font-bold leading-tight lg:text-5xl xl:text-6xl">
//                 Manage Your
//                 <br />
//                 Restaurant
//                 <br />
//                 <span className="text-emerald-300">Smarter</span>
//               </h2>

//               <p className="mt-6 text-lg text-gray-200">
//                 Complete solution for table management, kitchen display,
//                 waiter ordering, billing & real‑time reporting.
//               </p>
//             </div>

            
//           </div>

//           {/* RIGHT PANEL – Login Form */}
//           <div className="p-6 sm:p-8 lg:p-12">
//             <div className="mx-auto w-full max-w-md">
//               {/* Mobile Logo */}
//               <div className="mb-8 text-center lg:hidden">
//                 <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-3xl shadow-md">
//                   🍽️
//                 </div>
//                 <h2 className="text-2xl font-bold text-white">GreenBite POS</h2>
//               </div>

//               {/* Secure Badge */}
//               <div className="mb-6 flex justify-end">
//                 <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-100 backdrop-blur-sm">
//                   <ShieldCheck size={14} />
//                   <span>Secure Login</span>
//                 </div>
//               </div>

//               <h3 className="text-3xl font-bold text-white sm:text-4xl">Welcome Back</h3>
//               <p className="mb-8 text-gray-300">Sign in to your account</p>

//               <form className="space-y-5">
//                 {/* Email */}
//                 <div>
//                   <label className="mb-1 block text-sm font-medium text-gray-200">Email</label>
//                   <div className="relative">
//                     <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
//                     <input
//                       type="email"
//                       placeholder="chef@greenbite.com"
//                       className="w-full rounded-xl border border-white/20 bg-white/10 py-3.5 pl-11 pr-4 text-white placeholder:text-gray-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
//                     />
//                   </div>
//                 </div>

//                 {/* Password */}
//                 <div>
//                   <label className="mb-1 block text-sm font-medium text-gray-200">Password</label>
//                   <div className="relative">
//                     <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
//                     <input
//                       type={showPassword ? "text" : "password"}
//                       placeholder="••••••••"
//                       className="w-full rounded-xl border border-white/20 bg-white/10 py-3.5 pl-11 pr-12 text-white placeholder:text-gray-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
//                     >
//                       {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                     </button>
//                   </div>
//                 </div>

//                 {/* Role */}
//                 <div>
//                   <label className="mb-1 block text-sm font-medium text-gray-200">Role</label>
//                   <select className="w-full rounded-xl border border-white/20 bg-white/10 py-3.5 px-4 text-black focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50">
//                     <option className="bg-green-300">Administrator</option>
//                     <option className="bg-green-300">Cashier</option>
//                     <option className="bg-green-300">Kitchen</option>
//                     <option className="bg-green-300">Waiter</option>
//                   </select>
//                 </div>

//                 {/* Extras */}
//                 <div className="flex items-center justify-between">
//                   <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-300">
//                     <input type="checkbox" className="rounded border-gray-400 bg-white/10 text-emerald-500 focus:ring-emerald-500" />
//                     Remember me
//                   </label>
//                   <button type="button" className="text-sm text-emerald-300 hover:text-emerald-200">
//                     Forgot password?
//                   </button>
//                 </div>

//                 {/* Login Button */}
//                 <button className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 py-3.5 font-semibold text-white transition-all hover:shadow-lg hover:shadow-emerald-500/30">
//                   <span className="relative z-10 flex items-center justify-center gap-2">
//                     Sign In
//                     <Sparkles size={18} className="transition-transform group-hover:rotate-12" />
//                   </span>
//                   <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-transform duration-300 group-hover:translate-x-0" />
//                 </button>
//               </form>

//               {/* Divider */}
              
              

//               <p className="mt-8 text-center text-sm text-gray-400">
//                 Need help?{" "}
//                 <button className="text-emerald-300 hover:text-emerald-200">
//                   Contact Support
//                 </button>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { Eye, EyeOff, Mail, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className="relative min-h-screen w-full overflow-auto bg-gradient-to-br from-gray-900 to-green-950 font-sans antialiased">

      {/* Background Image */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1800')",
        }}
      />

      {/* Overlay */}
      <div className="fixed inset-0 bg-gradient-to-r from-black/70 via-green-900/60 to-black/40 backdrop-blur-[2px]" />

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-2 sm:p-6 lg:p-6">

        <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl bg-white/10 shadow-2xl backdrop-blur-xl lg:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="hidden lg:flex flex-col justify-between p-12 text-white">

            <div>
              <div className="mb-8 flex items-center gap-4">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-3xl shadow-lg">
                  🍽️
                </div>

                <div>
                  <h1 className="text-4xl font-bold">
                    GreenBite
                  </h1>

                  <p className="text-emerald-200">
                    Restaurant POS System
                  </p>
                </div>

              </div>

              <div className="my-8 h-px w-16 bg-emerald-400/50"></div>

              <h2 className="text-5xl xl:text-6xl font-bold leading-tight">
                Manage Your
                <br />
                Restaurant
                <br />
                <span className="text-emerald-300">
                  Smarter
                </span>
              </h2>

              <p className="mt-6 text-lg text-gray-200 max-w-lg">
                Complete restaurant management solution
                for table management, kitchen display,
                waiter ordering, billing and reporting.
              </p>
            </div>

            

          </div>

          {/* RIGHT SIDE */}
          <div className="p-4 sm:p-8 lg:p-10">

            <div className="mx-auto w-full max-w-md">

              {/* Mobile Logo */}
              <div className="mb-8 text-center lg:hidden">

                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-4xl">
                  🍽️
                </div>

                <h2 className="text-3xl font-bold text-white">
                  GreenBite POS
                </h2>

              </div>

              {/* Secure Login */}
              <div className="mb-6 flex justify-end">

                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-4 py-2 text-sm text-emerald-100 backdrop-blur-sm">
                  <ShieldCheck size={16} />
                  Secure Login
                </div>

              </div>

              <h3 className="text-4xl font-bold text-white">
                Welcome Back
              </h3>

              <p className="mb-8 text-gray-300">
                Sign in to your account
              </p>

              <form className="space-y-5">

                {/* Email */}
                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-200">
                    Email
                  </label>

                  <div className="relative">

                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="email"
                      placeholder="admin@greenbite.com"
                      className="w-full rounded-xl border border-white/20 bg-white/10 py-3 pl-12 pr-4 text-white placeholder:text-gray-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                    />

                  </div>

                </div>

                {/* Password */}
                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-200">
                    Password
                  </label>

                  <div className="relative">

                    <Lock
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-white/20 bg-white/10 py-3 pl-12 pr-12 text-white placeholder:text-gray-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>

                  </div>

                </div>

                {/* Role */}
                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-200">
                    Role
                  </label>

                  <select className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-black focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50">
                    <option>Administrator</option>
                    <option>Cashier</option>
                    <option>Kitchen</option>
                    <option>Waiter</option>
                  </select>

                </div>

                {/* Remember */}
                <div className="flex items-center justify-between">

                  <label className="flex items-center gap-2 text-sm text-gray-300">
                    <input type="checkbox" />
                    Remember Me
                  </label>

                  <button
                    type="button"
                    className="text-sm text-emerald-300 hover:text-emerald-200"
                  >
                    Forgot Password?
                  </button>

                </div>

                {/* Sign In */}
                <button
                  type="button"
                  onClick={handleLogin}
                  className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 py-4 font-semibold text-white transition-all hover:shadow-lg hover:shadow-emerald-500/30"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Sign In
                    <Sparkles
                      size={18}
                      className="transition-transform group-hover:rotate-12"
                    />
                  </span>
                </button>

              </form>

              <p className="mt-8 text-center text-sm text-gray-400">
                Need help?{" "}
                <button className="text-emerald-300 hover:text-emerald-200">
                  Contact Support
                </button>
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}