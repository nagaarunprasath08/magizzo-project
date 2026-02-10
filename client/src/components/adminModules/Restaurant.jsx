import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Bell, ChevronDown, Plus, Store, MapPin, Star, TrendingUp, Eye, Edit2, Trash2, ChevronLeft, ChevronRight, X, Filter, Printer, Download } from 'lucide-react';

const Restaurant = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 100 }
        }
    };

    const stats = [
        { label: "Total Venues", value: "42", icon: Store, color: "bg-green-100 text-green-600" },
        { label: "Locations", value: "12 Cities", icon: MapPin, color: "bg-blue-100 text-blue-600" },
        { label: "Avg Rating", value: "4.7 / 5.0", icon: Star, color: "bg-yellow-100 text-yellow-600" },
        { label: "MoM Growth", value: "+12.5%", icon: TrendingUp, color: "bg-emerald-100 text-emerald-600" },
    ];

    const restaurants = [
        { id: "REST-9021", name: "The Green Bistro", location: "Manhattan, New York", rating: 4.8, reviews: 120, status: true, image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=100&h=100" },
        { id: "REST-4432", name: "Artisan Pizzeria", location: "Beverly Hills, LA", rating: 4.5, reviews: 84, status: true, image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=100&h=100" },
        { id: "REST-1182", name: "Neon Lounge", location: "Soho, London", rating: 4.2, reviews: 230, status: false, image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=100&h=100" },
        { id: "REST-5561", name: "Sushi Zen", location: "Shibuya, Tokyo", rating: 4.9, reviews: 312, status: true, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=100&h=100" },
    ];

    return (
        <motion.div
            className="ml-64 flex-1 p-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Sticky Header Wrapper */}
            <div className={`sticky top-0 z-20 px-8 -mx-8 pt-8 -mt-8 pb-1 transition-all duration-300 ${isScrolled ? 'bg-orange-500 shadow-md' : 'bg-gray-50'}`}>
                <motion.div className="flex justify-between items-start mb-6" variants={itemVariants}>
                    <div>
                        <h1 className={`text-2xl font-bold transition-colors ${isScrolled ? 'text-white' : 'text-gray-800'}`}>Restaurant Management</h1>
                        <p className={`mt-1 text-sm transition-colors ${isScrolled ? 'text-orange-100' : 'text-gray-500'}`}>Manage your restaurant network across 12 different cities.</p>
                    </div>
                    <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm">
                        <Plus size={18} />
                        Add New Restaurant
                    </button>
                </motion.div>

                <motion.header
                    className="mb-8 flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100"
                    variants={itemVariants}
                >
                    {/* Search Bar */}
                    <div className="relative w-96">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search restaurants, locations, or IDs..."
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/20 transition-all placeholder-gray-400"
                        />
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-6">
                        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-2 w-2 h-2 bg-orange-500 rounded-full border border-white"></span>
                        </button>
                        <div className="h-8 w-px bg-gray-200"></div>
                        <button className="flex items-center gap-3 text-gray-700 hover:text-gray-900 transition-colors">
                            <span className="font-medium text-sm">Global Network</span>
                            <ChevronDown size={16} className="text-gray-400" />
                        </button>
                    </div>
                </motion.header>
            </div>

            {/* Stats Cards */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
                variants={itemVariants}
            >
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-orange-500 uppercase tracking-wide mb-1">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                        </div>
                        <div className={`p-3 rounded-lg ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                    </div>
                ))}
            </motion.div>

            {/* Main Content Card */}
            <motion.div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden" variants={itemVariants}>

                {/* Filters Header */}
                <div className="p-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Filter By:</span>
                        <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 font-medium">
                                All Cities <ChevronDown size={14} />
                            </button>
                            <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 font-medium">
                                All Status <ChevronDown size={14} />
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="text-xs font-medium text-gray-500 hover:text-gray-700 flex items-center gap-1">
                            <Download size={14} /> Export CSV
                        </button>
                        <button className="text-xs font-medium text-gray-500 hover:text-gray-700 flex items-center gap-1">
                            <Printer size={14} /> Print
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100 text-left">
                                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Restaurant</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Location</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Rating</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {restaurants.map((restaurant) => (
                                <tr key={restaurant.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={restaurant.image}
                                                alt={restaurant.name}
                                                className="w-12 h-12 rounded-lg object-cover shadow-sm bg-gray-200"
                                            />
                                            <div>
                                                <h4 className="text-sm font-bold text-gray-800">{restaurant.name}</h4>
                                                <p className="text-xs text-orange-500 font-medium mt-0.5">ID: {restaurant.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-gray-600">{restaurant.location}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${restaurant.status ? 'bg-orange-500' : 'bg-gray-200'}`}>
                                            <div className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ease-in-out ${restaurant.status ? 'translate-x-5' : 'translate-x-0'}`}></div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <div className="flex items-center gap-1.5">
                                                <Star size={14} className="fill-orange-400 text-orange-400" />
                                                <span className="text-sm font-bold text-gray-800">{restaurant.rating}</span>
                                            </div>
                                            <span className="text-xs text-orange-500 mt-0.5">{restaurant.reviews} Reviews</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-3">
                                            <button className="text-gray-400 hover:text-blue-500 transition-colors"><Eye size={18} /></button>
                                            <button className="text-gray-400 hover:text-orange-500 transition-colors"><Edit2 size={18} /></button>
                                            <button className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50/30">
                    <p className="text-xs text-orange-500 font-medium">Showing 1 to 4 of 42 results</p>
                    <div className="flex items-center gap-2">
                        <button className="p-1.5 border border-gray-200 rounded text-gray-400 hover:bg-gray-50 bg-white">
                            <ChevronLeft size={14} />
                        </button>
                        <button className="w-7 h-7 flex items-center justify-center bg-orange-500 text-white rounded text-xs font-bold">1</button>
                        <button className="w-7 h-7 flex items-center justify-center border border-gray-200 bg-white text-gray-600 rounded text-xs font-medium hover:bg-gray-50">2</button>
                        <button className="w-7 h-7 flex items-center justify-center border border-gray-200 bg-white text-gray-600 rounded text-xs font-medium hover:bg-gray-50">3</button>
                        <button className="p-1.5 border border-gray-200 rounded text-gray-400 hover:bg-gray-50 bg-white">
                            <ChevronRight size={14} />
                        </button>
                    </div>
                </div>

            </motion.div>
        </motion.div>
    );
};

export default Restaurant;
