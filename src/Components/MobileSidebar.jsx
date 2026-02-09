import React from 'react'
import { X, Plus, Heart, Search, User, Mail, Phone, ChevronDown } from 'lucide-react'

const MobileSidebar = ({ isOpen, onClose, menuItems }) => {
    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-[999] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 w-[300px] bg-white z-[1000] transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col shadow-2xl`}>
                {/* Header */}
                <div className="bg-[#f6f6f6] h-14 flex items-center justify-between px-5 border-b border-gray-100">
                    <span className="text-[12px] font-bold tracking-widest text-[#222] uppercase">MENU</span>
                    <button
                        onClick={onClose}
                        className="text-[#222] hover:text-[#43D1F0] transition-colors p-2"
                    >
                        <X size={22} strokeWidth={1.5} />
                    </button>
                </div>

                {/* Menu List */}
                <div className="flex-1 overflow-y-auto">
                    <ul className="border-t border-gray-100">
                        {menuItems.map((item, index) => (
                            <li key={index} className="border-b border-gray-100">
                                <div className="flex items-center justify-between px-5 py-4 group">
                                    <div className="flex items-center gap-3">
                                        <a
                                            href={item.link}
                                            className="text-[14px] font-medium text-[#222] group-hover:text-[#43D1F0] transition-colors"
                                        >
                                            {item.name}
                                        </a>
                                        {item.badge && (
                                            <span className={`px-1.5 py-0.5 text-[9px] font-bold text-white uppercase rounded-sm ${item.badgeColor}`}>
                                                {item.badge}
                                            </span>
                                        )}
                                    </div>
                                    {item.name !== 'Buy Theme' && <Plus size={16} className="text-gray-400" />}
                                </div>
                            </li>
                        ))}

                        {/* Utility Links */}
                        <li className="border-b border-gray-100">
                            <div className="flex items-center gap-3 px-5 py-4 text-[#222] hover:text-[#43D1F0] transition-colors cursor-pointer">
                                <Heart size={18} strokeWidth={1.5} />
                                <span className="text-[14px] font-medium">Wishlist</span>
                            </div>
                        </li>
                        <li className="border-b border-gray-100">
                            <div className="flex items-center gap-3 px-5 py-4 text-[#222] hover:text-[#43D1F0] transition-colors cursor-pointer">
                                <Search size={18} strokeWidth={1.5} />
                                <span className="text-[14px] font-medium">Search</span>
                            </div>
                        </li>
                        <li className="border-b border-gray-100">
                            <div className="flex items-center gap-3 px-5 py-4 text-[#222] hover:text-[#43D1F0] transition-colors cursor-pointer">
                                <User size={18} strokeWidth={1.5} />
                                <span className="text-[14px] font-medium">Account</span>
                            </div>
                        </li>
                    </ul>

                    {/* Contact Info Section */}
                    <div className="p-5 border-b border-gray-100">
                        <h4 className="text-[16px] font-semibold text-[#222] mb-4">Need help ?</h4>
                        <div className="space-y-3 text-[14px] text-[#222]">
                            <p className="flex flex-col">
                                <span className="text-gray-500">Email:</span>
                                <span className="font-bold">info@fashionshop.com</span>
                            </p>
                            <p className="flex flex-col">
                                <span className="text-gray-500">Phone:</span>
                                <span className="font-bold">(212) 555-1234</span>
                            </p>
                        </div>
                    </div>

                    {/* Language & Currency */}
                    <div className="p-5 space-y-4">
                        <div className="flex items-center justify-between text-[14px] text-[#222] cursor-pointer">
                            <div className="flex items-center gap-2">
                                <img src="https://flagcdn.com/w20/ae.png" alt="AED" className="w-5 h-4 object-cover" />
                                <span>AED</span>
                            </div>
                            <ChevronDown size={14} />
                        </div>
                        <div className="flex items-center justify-between text-[14px] text-[#222] cursor-pointer">
                            <span>English</span>
                            <ChevronDown size={14} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default MobileSidebar
