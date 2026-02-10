import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, CheckCircle, XCircle, Search, Filter, Eye, Bell, ChevronDown, Clock, Calendar, Check, X, Download, CheckSquare, Timer, Bike, Car, Truck, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

const Approval = () => {
    const [activeTab, setActiveTab] = useState('Pending Approvals');
    const [selectedProduct, setSelectedProduct] = useState(null);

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

    return (
        <motion.div
            className="ml-64 flex-1 p-8 min-h-screen bg-gray-50"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header */}
            <div className="px-8 pt-8 pb-1">
                <motion.div className="flex justify-between items-start mb-6" variants={itemVariants}>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Approvals</h1>
                        <p className="mt-1 text-sm text-gray-500">Review and manage pending requests.</p>
                    </div>
                </motion.div>

                <motion.header
                    className="mb-8 flex justify-end items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100"
                    variants={itemVariants}
                >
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

            {/* Tabs */}
            <motion.div className="flex mb-6 border-b border-gray-200" variants={itemVariants}>
                {['Pending Approvals', 'Delivery Partner Approvals', 'Product Approval'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-3 px-4 text-sm font-semibold transition-colors relative ${activeTab === tab ? 'text-orange-500' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {tab}
                        {activeTab === tab && (
                            <motion.div
                                layoutId="activeApprovalTab"
                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"
                            />
                        )}
                    </button>
                ))}
            </motion.div>

            {/* Content */}
            {activeTab === 'Pending Approvals' ? (
                <motion.div
                    key="pending-approvals"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-sm font-medium">Total Pending</h4>
                                <h2 className="text-3xl font-bold text-gray-800 mt-2">24</h2>
                                <p className="text-sm text-green-600 mt-1 font-medium">+4 since yesterday</p>
                            </div>
                            <div className="p-3 bg-orange-50 rounded-lg text-orange-500">
                                <Clock size={24} />
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-sm font-medium">Approved Today</h4>
                                <h2 className="text-3xl font-bold text-gray-800 mt-2">12</h2>
                                <p className="text-sm text-gray-400 mt-1">Daily target: 15</p>
                            </div>
                            <div className="p-3 bg-green-50 rounded-lg text-green-500">
                                <CheckCircle size={24} />
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-sm font-medium">Rejected Today</h4>
                                <h2 className="text-3xl font-bold text-gray-800 mt-2">3</h2>
                                <p className="text-sm text-gray-400 mt-1">Compliance checks</p>
                            </div>
                            <div className="p-3 bg-red-50 rounded-lg text-red-500">
                                <XCircle size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Filter Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <div className="relative flex-1 max-w-lg">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search by restaurant name or location..."
                                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder-gray-400"
                            />
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                                <Filter size={16} />
                                Filter
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                                <Calendar size={16} />
                                Date Range
                            </button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-orange-50/30 border-b border-gray-100 text-left">
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Restaurant</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Location</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Applied Date</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {[
                                        { name: "The Golden Fork", cuisine: "Fine Dining", location: "Chennai", date: "Oct 24, 2023", status: "PENDING", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=100&h=100" },
                                        { name: "Sakura Sushi", cuisine: "Japanese", location: "Chennai", date: "Oct 23, 2023", status: "PENDING", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=100&h=100" },
                                        { name: "Pizzeria Napoli", cuisine: "Italian", location: "Chennai", date: "Oct 22, 2023", status: "PENDING", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=100&h=100" },
                                        { name: "Smash Burger Co", cuisine: "Fast Casual", location: "Chennai", date: "Oct 21, 2023", status: "PENDING", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=100&h=100" },
                                        { name: "Green Garden", cuisine: "Vegetarian", location: "Chennai", date: "Oct 20, 2023", status: "PENDING", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=100&h=100" },
                                    ].map((item, i) => (
                                        <tr key={i} className="hover:bg-gray-50/50 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
                                                    <div>
                                                        <h4 className="text-sm font-bold text-gray-800 group-hover:text-orange-600 transition-colors">{item.name}</h4>
                                                        <p className="text-xs text-gray-500 mt-0.5">{item.cuisine}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-600">{item.location}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{item.date}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-bold uppercase tracking-wide">
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end items-center gap-2">
                                                    <button className="text-xs font-bold text-orange-500 hover:text-orange-600 mr-2">View Details</button>
                                                    <button className="p-1.5 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors shadow-sm">
                                                        <Check size={14} />
                                                    </button>
                                                    <button className="p-1.5 bg-gray-100 text-gray-400 rounded hover:bg-red-50 hover:text-red-500 transition-colors border border-gray-200">
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                            <p>Showing 1 to 5 of 24 applications</p>
                            <div className="flex items-center gap-2">
                                <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50">Previous</button>
                                <button className="w-8 h-8 flex items-center justify-center bg-orange-500 text-white rounded font-medium">1</button>
                                <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50">2</button>
                                <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50">3</button>
                                <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">Next</button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ) : activeTab === 'Delivery Partner Approvals' ? (
                <motion.div
                    key="delivery-approvals"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    {/* Header Actions */}
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800">Delivery Partner Approvals</h2>
                            <p className="text-gray-500 text-sm mt-1">Review and manage pending applications for new delivery drivers.</p>
                        </div>
                        <div className="flex gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
                                <Download size={16} />
                                Export CSV
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 rounded-lg text-sm font-medium text-white hover:bg-orange-600 shadow-sm">
                                <CheckSquare size={16} />
                                Bulk Approve
                            </button>
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Total Pending</h4>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <h2 className="text-3xl font-bold text-gray-800">42</h2>
                                    <span className="text-xs font-medium text-green-500 bg-green-50 px-1.5 py-0.5 rounded">+5.2%</span>
                                </div>
                            </div>
                            <div className="p-3 bg-orange-50 rounded-lg text-orange-500">
                                <ClipboardCheck size={20} />
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Approved Today</h4>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <h2 className="text-3xl font-bold text-gray-800">12</h2>
                                    <span className="text-xs font-medium text-red-500 bg-red-50 px-1.5 py-0.5 rounded">-2.1%</span>
                                </div>
                            </div>
                            <div className="p-3 bg-green-50 rounded-lg text-green-500">
                                <CheckCircle size={20} />
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Avg. Time to Review</h4>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <h2 className="text-3xl font-bold text-gray-800">4.5h</h2>
                                    <span className="text-xs font-medium text-green-500 bg-green-50 px-1.5 py-0.5 rounded">-12% faster</span>
                                </div>
                            </div>
                            <div className="p-3 bg-blue-50 rounded-lg text-blue-500">
                                <Timer size={20} />
                            </div>
                        </div>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex items-center gap-6 mb-6 border-b border-gray-200 pb-1">
                        {['All Applications', 'Bike', 'Car', 'Van'].map((type, index) => (
                            <button
                                key={type}
                                className={`pb-3 text-sm font-medium transition-colors border-b-2 ${index === 0 ? 'text-orange-500 border-orange-500' : 'text-gray-500 border-transparent hover:text-gray-700'}`}
                            >
                                <span className="flex items-center gap-2">
                                    {type === 'Bike' && <Bike size={16} />}
                                    {type === 'Car' && <Car size={16} />}
                                    {type === 'Van' && <Truck size={16} />}
                                    {type}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-100 text-left">
                                        <th className="px-6 py-4 w-12">
                                            <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                                        </th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Partner Name</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Vehicle Details</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Applied Date</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {[
                                        { name: "John Doe", email: "john.doe@email.com", vehicle: "Yamaha MT-03 (ABC-1234)", type: "Bike", date: "Oct 24, 2023 10:15 AM", status: "Pending Review", image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=100&h=100" },
                                        { name: "Sarah Smith", email: "sarah.s@domain.co", vehicle: "Toyota Prius (XYZ-9876)", type: "Car", date: "Oct 23, 2023 02:45 PM", status: "Pending Review", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100" },
                                        { name: "Michael Chen", email: "m.chen@logistics.net", vehicle: "Honda Super Cub (DEF-5678)", type: "Van", date: "Oct 23, 2023 09:12 AM", status: "Pending Review", image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100&h=100" },
                                    ].map((item, i) => (
                                        <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-full object-cover border border-gray-100" />
                                                    <div>
                                                        <h4 className="text-sm font-bold text-gray-800">{item.name}</h4>
                                                        <p className="text-xs text-gray-500">{item.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    {item.type === 'Bike' && <Bike size={16} className="text-orange-500" />}
                                                    {item.type === 'Car' && <Car size={16} className="text-blue-500" />}
                                                    {item.type === 'Van' && <Truck size={16} className="text-purple-500" />}
                                                    <span>{item.vehicle}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{item.date}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold border border-yellow-200">
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end items-center gap-3">
                                                    <button className="text-gray-400 hover:text-gray-600 transition-colors"><Eye size={18} /></button>
                                                    <button className="text-green-500 hover:text-green-600 transition-colors"><CheckCircle size={18} /></button>
                                                    <button className="text-red-400 hover:text-red-500 transition-colors"><XCircle size={18} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                            <p>Showing <span className="font-bold text-gray-900">1</span> to <span className="font-bold text-gray-900">3</span> of <span className="font-bold text-gray-900">42</span> results</p>
                            <div className="flex items-center gap-2">
                                <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50 text-xs font-medium">Previous</button>
                                <button className="w-8 h-8 flex items-center justify-center bg-orange-500 text-white rounded font-medium text-xs">1</button>
                                <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50 text-gray-600 font-medium text-xs">2</button>
                                <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50 text-gray-600 font-medium text-xs">3</button>
                                <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 text-xs font-medium">Next</button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ) : (
                <motion.div
                    key="product-approval"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    {/* Header Actions */}
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800">Product Approval</h2>
                            <p className="text-orange-400 text-sm mt-1">Review and manage pending menu item submissions.</p>
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
                            <RefreshCw size={16} />
                            Refresh List
                        </button>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-orange-500 text-xs font-bold uppercase tracking-wider">Pending</h4>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <h2 className="text-3xl font-bold text-gray-800">24</h2>
                                    <span className="text-xs font-medium text-green-500 bg-green-50 px-1.5 py-0.5 rounded">+12% this week</span>
                                </div>
                            </div>
                            <div className="p-3 bg-orange-50 rounded-lg text-orange-500">
                                <ClipboardCheck size={20} />
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Approved</h4>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <h2 className="text-3xl font-bold text-gray-800">1,240</h2>
                                    <span className="text-xs font-medium text-green-500 bg-green-50 px-1.5 py-0.5 rounded">+5% total</span>
                                </div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg text-gray-400">
                                <CheckCircle size={20} />
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Rejected</h4>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <h2 className="text-3xl font-bold text-gray-800">86</h2>
                                    <span className="text-xs font-medium text-red-500 bg-red-50 px-1.5 py-0.5 rounded">-2% decrease</span>
                                </div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg text-gray-400">
                                <XCircle size={20} />
                            </div>
                        </div>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex items-center gap-8 mb-6 border-b border-gray-200 pb-1">
                        {['Pending Review', 'Approved Items', 'Rejected Items'].map((status, index) => (
                            <button
                                key={status}
                                className={`pb-3 text-sm font-bold transition-colors border-b-2 flex items-center gap-2 ${index === 0 ? 'text-orange-500 border-orange-500' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
                            >
                                {status === 'Pending Review' && <ClipboardCheck size={16} />}
                                {status === 'Approved Items' && <CheckCircle size={16} />}
                                {status === 'Rejected Items' && <XCircle size={16} />}
                                {status}
                            </button>
                        ))}
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-orange-50/30 border-b border-gray-100 text-left">
                                        <th className="px-6 py-4 text-xs font-bold text-gray-900 uppercase tracking-wider">Product</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-900 uppercase tracking-wider">Restaurant</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-900 uppercase tracking-wider">Category</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-900 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-900 uppercase tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {[
                                        { name: "Classic Wagyu Burger", restaurant: "Gourmet Burger Kitchen", category: "FAST FOOD", status: "PENDING", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=100&h=100" },
                                        { name: "Dragon Roll Platter", restaurant: "Moshi Moshi Sushi", category: "JAPANESE", status: "PENDING", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=100&h=100" },
                                        { name: "Tropical Acai Bowl", restaurant: "Pure Health Bar", category: "HEALTHY", status: "PENDING", image: "https://images.unsplash.com/photo-1590301157890-4810ed35dbc4?auto=format&fit=crop&q=80&w=100&h=100" },
                                        { name: "Classic Pepperoni", restaurant: "Pizzeria Roma", category: "ITALIAN", status: "PENDING", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=100&h=100" },
                                    ].map((item, i) => (
                                        <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
                                                    <span className="text-sm font-bold text-gray-900">{item.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 font-medium">{item.restaurant}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-lg text-xs font-bold uppercase tracking-wide">
                                                    {item.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1.5 px-3 py-1 bg-yellow-100 w-fit rounded-full">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>
                                                    <span className="text-xs font-bold text-yellow-700 uppercase tracking-wide">
                                                        {item.status}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end items-center gap-2">
                                                    <button className="flex items-center justify-center w-8 h-8 bg-orange-500 rounded text-white hover:bg-orange-600 transition-colors shadow-sm">
                                                        <Check size={16} />
                                                    </button>
                                                    <button className="flex items-center justify-center w-8 h-8 bg-white border border-gray-200 rounded text-gray-400 hover:text-red-500 hover:border-red-200 transition-colors">
                                                        <X size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => setSelectedProduct(item)}
                                                        className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded text-gray-500 hover:bg-gray-200 transition-colors"
                                                    >
                                                        <Eye size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                            <p className="text-xs text-gray-500 font-medium">Showing <span className="text-orange-500 font-bold">1-4</span> of <span className="text-orange-500 font-bold">24</span> pending items</p>
                            <div className="flex items-center gap-2">
                                <button className="w-8 h-8 flex items-center justify-center bg-white rounded text-gray-400 hover:bg-gray-50">
                                    <ChevronLeft size={14} />
                                </button>
                                <button className="w-8 h-8 flex items-center justify-center bg-orange-500 text-white rounded text-xs font-bold shadow-sm">1</button>
                                <button className="w-8 h-8 flex items-center justify-center bg-white border border-gray-100 text-gray-600 rounded text-xs font-medium hover:bg-gray-50">2</button>
                                <button className="w-8 h-8 flex items-center justify-center bg-white border border-gray-100 text-gray-600 rounded text-xs font-medium hover:bg-gray-50">3</button>
                                <button className="w-8 h-8 flex items-center justify-center bg-white rounded text-gray-600 hover:bg-gray-50">
                                    <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Product Details Modal */}
            {activeTab === 'Product Approval' && selectedProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden"
                    >
                        {/* Modal Content - same as before but without the syntax error context */}
                        <div className="relative h-48 bg-gray-100">
                            <img
                                src={selectedProduct.image}
                                alt={selectedProduct.name}
                                className="w-full h-full object-cover"
                            />
                            <button
                                onClick={() => setSelectedProduct(null)}
                                className="absolute top-4 right-4 p-2 bg-white/90 rounded-full text-gray-600 hover:text-gray-900 transition-colors shadow-sm"
                            >
                                <X size={20} />
                            </button>
                            <div className="absolute bottom-4 left-4">
                                <span className="px-3 py-1 bg-white/90 backdrop-blur text-orange-600 rounded-lg text-xs font-bold uppercase tracking-wide shadow-sm">
                                    {selectedProduct.category}
                                </span>
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">{selectedProduct.name}</h3>
                                    <p className="text-gray-500 font-medium">{selectedProduct.restaurant}</p>
                                </div>
                                <div className="text-right">
                                    <span className="block text-2xl font-bold text-orange-600">$12.99</span>
                                    <span className="text-xs text-gray-400">Base Price</span>
                                </div>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div>
                                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Description</h4>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        A premium selection featuring high-quality ingredients. This dish is prepared fresh to order, ensuring maximum flavor and satisfaction. Perfect for lunch or dinner.
                                    </p>
                                </div>

                                <div>
                                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Ingredients & Tags</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {['Fresh', 'Organic', 'Gluten-Free', 'Spicy'].map((tag) => (
                                            <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium border border-gray-200">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3 pt-6 border-t border-gray-100">
                                <button
                                    onClick={() => setSelectedProduct(null)}
                                    className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button className="flex-1 py-2.5 bg-red-50 text-red-600 rounded-lg font-bold hover:bg-red-100 transition-colors flex items-center justify-center gap-2">
                                    <XCircle size={18} />
                                    Reject Item
                                </button>
                                <button className="flex-[2] py-2.5 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-500/30">
                                    <CheckCircle size={18} />
                                    Approve Item
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </motion.div>

    );
};

export default Approval;
