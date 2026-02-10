import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Lock, ArrowRight, ShieldCheck, Pizza, Utensils, Coffee, IceCream, UtensilsCrossed, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Loginpage = () => {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (adminId === 'admin' && password === 'admin') {
      setIsLoading(true);
      setTimeout(() => {
        navigate('/selection');
      }, 3000);
    } else {
      setError(true);
      setTimeout(() => setError(false), 3000);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center p-4">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-orange-500 flex flex-col items-center justify-center p-4"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 border-4 border-white/30 border-t-white rounded-full absolute -top-4 -left-4"
              />
              <motion.div
                key="food-icon"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="bg-white p-4 rounded-full shadow-lg z-10 relative"
              >
                <Utensils className="w-8 h-8 text-orange-500" />
              </motion.div>
            </div>
            <motion.h2
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-white text-2xl font-bold mt-8 tracking-wider"
            >
              PREPARING KITCHEN...
            </motion.h2>
            <div className="flex gap-4 mt-8">
              {[Pizza, Coffee, IceCream].map((Icon, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                >
                  <Icon className="w-6 h-6 text-orange-200" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 border-2 border-red-100 flex flex-col items-center max-w-sm mx-4 pointer-events-auto">
              <div className="relative mb-4">
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center border-4 border-gray-200"
                >
                  <UtensilsCrossed className="w-12 h-12 text-gray-300" />
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="absolute -bottom-2 -right-2 bg-red-500 rounded-full p-2"
                >
                  <X className="w-6 h-6 text-white" />
                </motion.div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Invalid Credentials</h3>
              <p className="text-gray-500 text-center text-sm">
                Oops! The credentials you provided are invalid. Please check the menu and try again.
              </p>
              <button
                onClick={() => setError(false)}
                className="mt-6 px-6 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold hover:bg-red-200 transition-colors"
              >
                Try Again
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-orange-100"
      >
        <div className="bg-orange-500 p-6 md:p-8 text-center relative overflow-hidden">
          {/* Abstract shapes/circles for bg effect */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              x: [0, 15, 0],
              y: [0, 15, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-12 -mt-12"
          />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              x: [0, -20, 0],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-8 -mb-8"
          />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm"
          >
            <ShieldCheck className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Admin Portal</h1>
          <p className="text-orange-100">Sign in to manage the system</p>
        </div>

        <div className="p-6 md:p-8">
          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 ml-1">Admin ID</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-orange-400" />
                </div>
                <input
                  type="text"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all outline-none bg-gray-50 hover:bg-white"
                  placeholder="Enter your admin ID"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 ml-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-orange-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all outline-none bg-gray-50 hover:bg-white"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold py-3.5 px-4 rounded-xl shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2 hover:from-orange-600 hover:to-orange-700 transition-all"
            >
              Login securely
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <a href="#" className="text-sm text-orange-500 hover:text-orange-700 font-medium transition-colors">
              Forgot Administrator Credentials?
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Loginpage;
