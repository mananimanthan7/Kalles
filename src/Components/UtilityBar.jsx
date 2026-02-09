import React, { useState, useRef, useEffect } from 'react'
import { Phone, Mail, MapPin, ChevronDown, Search } from 'lucide-react'

const UtilityBar = () => {
    const [isCurrencyOpen, setIsCurrencyOpen] = useState(false)
    const [isLanguageOpen, setIsLanguageOpen] = useState(false)
    const [currencySearch, setCurrencySearch] = useState('')

    const currencyRef = useRef(null)
    const languageRef = useRef(null)

    const currencies = [
        { code: 'AED', name: 'United Arab Emirates dirham', flag: 'ae' },
        { code: 'DKK', name: 'Denmark', flag: 'dk' },
        { code: 'EUR', name: 'Finland', flag: 'fi' },
        { code: 'EUR', name: 'France', flag: 'fr' },
        { code: 'EUR', name: 'Germany', flag: 'de' },
        { code: 'HKD', name: 'Hong Kong SAR', flag: 'hk' },
        { code: 'EUR', name: 'Ireland', flag: 'ie' },
        { code: 'ILS', name: 'Israel', flag: 'il' },
        { code: 'EUR', name: 'Italy', flag: 'it' },
        { code: 'JPY', name: 'Japan', flag: 'jp' },
        { code: 'MYR', name: 'Malaysia', flag: 'my' },
        { code: 'EUR', name: 'Netherlands', flag: 'nl' },
        { code: 'NZD', name: 'New Zealand', flag: 'nz' },
        { code: 'USD', name: 'Norway', flag: 'no' },
        { code: 'PLN', name: 'Poland', flag: 'pl' },
        { code: 'EUR', name: 'Portugal', flag: 'pt' },
        { code: 'SGD', name: 'Singapore', flag: 'sg' },
        { code: 'KRW', name: 'South Korea', flag: 'kr' },
        { code: 'EUR', name: 'Spain', flag: 'es' },
        { code: 'SEK', name: 'Sweden', flag: 'se' },
        { code: 'CHF', name: 'Switzerland', flag: 'ch' },
    ]

    const languages = [
        { name: 'English', id: 'en' },
        { name: '简体中文', id: 'zh' },
        { name: 'العربية', id: 'ar' },
    ]

    const filteredCurrencies = currencies.filter(c =>
        c.name.toLowerCase().includes(currencySearch.toLowerCase()) ||
        c.code.toLowerCase().includes(currencySearch.toLowerCase())
    )

    // Close dropdowns on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (currencyRef.current && !currencyRef.current.contains(event.target)) setIsCurrencyOpen(false)
            if (languageRef.current && !languageRef.current.contains(event.target)) setIsLanguageOpen(false)
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <div className="bg-[#f6f6f6] border-b border-gray-100 py-2.5 relative z-[100]">
            <div className="container mx-auto px-4 flex items-center justify-between text-[12px] text-[#878787]">
                {/* Left Section: Contact Info */}
                <div className="hidden md:flex items-center space-x-5 text-black">
                    <div className="flex items-center gap-2 hover:text-[#43D1F0] cursor-pointer transition-colors">
                        <Phone size={14} strokeWidth={1.5} />
                        <span>+01 23456789</span>
                    </div>
                    <div className="flex items-center gap-2 hover:text-[#43D1F0] cursor-pointer transition-colors">
                        <Mail size={14} strokeWidth={1.5} />
                        <span>kalles@domain.com</span>
                    </div>
                </div>

                {/* Center Section: Promo message */}
                <div className="flex-1 text-center md:flex-none text-black">
                    <p>
                        Summer sale discount off <span className="text-[#43D1F0] font-semibold">50%</span>! <a href="/shop" className="hover:underline">Shop Now</a>
                    </p>
                </div>

                {/* Right Section: Utility Settings */}
                <div className="hidden md:flex items-center space-x-9">
                    <div className="flex items-center gap-1.5 hover:text-[#43D1F0] cursor-pointer transition-colors">
                        <MapPin size={14} strokeWidth={1.5} />
                        <span>Location</span>
                    </div>

                    {/* Currency Dropdown */}
                    <div className="relative" ref={currencyRef}>
                        <div
                            className="flex items-center gap-1.5 hover:text-[#43D1F0] cursor-pointer transition-colors"
                            onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
                        >
                            <img src="https://flagcdn.com/w20/ae.png" alt="AED" className="w-4 h-3 object-cover rounded-[1px]" />
                            <span className="font-medium text-[#222]">AED</span>
                            <ChevronDown size={12} className={`transition-transform duration-200 ${isCurrencyOpen ? 'rotate-180' : ''}`} />
                        </div>

                        {isCurrencyOpen && (
                            <div className="absolute top-full right-0 mt-3 w-[260px] bg-white shadow-xl border border-gray-100 rounded-sm py-4 animate-in fade-in slide-in-from-top-2 duration-200">
                                {/* Arrow Tail */}
                                <div className="absolute -top-1.5 right-6 w-3 h-3 bg-white border-t border-l border-gray-100 rotate-45" />

                                <div className="px-4 mb-3">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Search"
                                            className="w-full h-10 px-4 border border-gray-200 rounded-full text-[13px] focus:outline-none focus:border-[#43D1F0]"
                                            value={currencySearch}
                                            onChange={(e) => setCurrencySearch(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                                    {filteredCurrencies.map((item, idx) => (
                                        <div key={idx} className="px-5 py-2 hover:bg-gray-50 cursor-pointer flex items-center gap-3 group transition-colors">
                                            <img src={`https://flagcdn.com/w20/${item.flag}.png`} alt={item.code} className="w-5 h-3.5 object-cover" />
                                            <span className="text-[13px] text-[#222] font-medium group-hover:text-[#43D1F0]">
                                                {item.code} {item.code !== item.name ? `| ${item.name}` : ''}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Language Dropdown */}
                    <div className="relative" ref={languageRef}>
                        <div
                            className="flex items-center gap-1 group cursor-pointer hover:text-[#43D1F0] transition-colors"
                            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                        >
                            <span className="font-medium text-[#222]">English</span>
                            <ChevronDown size={12} className={`transition-transform duration-200 ${isLanguageOpen ? 'rotate-180' : ''}`} />
                        </div>

                        {isLanguageOpen && (
                            <div className="absolute top-full right-0 mt-3 w-[150px] bg-white shadow-xl border border-gray-100 rounded-sm py-4 animate-in fade-in slide-in-from-top-2 duration-200">
                                {/* Arrow Tail */}
                                <div className="absolute -top-1.5 right-6 w-3 h-3 bg-white border-t border-l border-gray-100 rotate-45" />

                                <div className="flex flex-col">
                                    {languages.map((item) => (
                                        <div
                                            key={item.id}
                                            className={`px-6 py-2 cursor-pointer text-[14px] hover:bg-gray-50 transition-colors ${item.id === 'en' ? 'text-[#43D1F0] font-medium' : 'text-[#222]'}`}
                                        >
                                            {item.name}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UtilityBar
