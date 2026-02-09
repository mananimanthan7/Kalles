import React from 'react';
import { Heart, Maximize2, RefreshCw } from 'lucide-react';

const products = [
    {
        id: 1,
        name: "Analogue Resin Strap",
        price: 113.00,
        image1: "https://kalles-5.myshopify.com/cdn/shop/files/eberj4183019d5e_q1_2-0_4e036e1e-79fe-4129-958e-9a1a2698ce6a.jpg?v=1717404543&width=360",
        image2: "https://kalles-5.myshopify.com/cdn/shop/files/eberj4183019d5e_q3_2-0_d06f4236-5147-48d3-83dd-13a55d4f57f7.jpg?v=1717404543&width=360",
        badge: "New",
        badgeColor: "bg-[#00a500]",
        sizes: ["S", "M", "L"]
    },
    {
        id: 2,
        name: "Ridley High Waist",
        price: 135.00,
        image1: "https://kalles-5.myshopify.com/cdn/shop/files/nlota2087710739_q1_2-0_8077af1c-2697-44de-bd4e-42cad31a16b3.jpg?v=1717404511&width=360",
        image2: "https://kalles-5.myshopify.com/cdn/shop/files/nlota2087710739_q2_2-0_8564d457-e030-45da-9ea5-a3aab2c582de.jpg?v=1717404511&width=360",
        sizes: ["S", "M", "L"]
    },
    {
        id: 3,
        name: "Blush Beanie",
        price: 57.00,
        oldPrice: 75.00,
        image1: "https://kalles-5.myshopify.com/cdn/shop/files/acndb3127517966_q3_2-0_63ec1a1b-3f15-4a68-84fc-0f04edc4b676.jpg?v=1751276039&width=360",
        image2: "https://kalles-5.myshopify.com/cdn/shop/files/acndb3127517966_q1_2-0_1a1dac3d-a619-462e-8846-e28f9706d326.jpg?v=1751276039&width=360",
        colors: ["#ccc", "#f8b9d4", "#000"]
    },
    {
        id: 4,
        name: "Cluse La Boheme Rose Gold",
        price: 169.00,
        oldPrice: 207.00,
        image1: "https://kalles-5.myshopify.com/cdn/shop/files/cinqa31079186d2_q1_2-0_8236c050-0b73-45e4-a750-7ba93e1b269d.jpg?v=1717404520&width=360",
        image2: "https://kalles-5.myshopify.com/cdn/shop/files/cinqa31079186d2_q5_2-0_082d5692-7308-4e0e-b3e6-5b74a2d23873.jpg?v=1717404520&width=360",
        badge: "-25%",
        badgeColor: "bg-[#ff4e00]",
        timer: "99d : 10h : 14m : 37s",
        colors: ["#d9ef8b", "#d1d5db", "#93c5fd"]
    },
    {
        id: 5,
        name: "Mercury Tee",
        price: 255.00,
        image1: "https://kalles-5.myshopify.com/cdn/shop/files/famer2052212158_q1_2-1_26f6b1d8-3197-4c2b-9230-2247b4c15689.jpg?v=1750845191&width=360",
        image2: "https://kalles-5.myshopify.com/cdn/shop/files/famer2052212158_q3_2-0_f7c5e359-3b0b-4b9b-8d59-a942a2ada36d.jpg?v=1750845191&width=360",
        colors: ["#eee", "#4b5563"]
    },
    {
        id: 6,
        name: "La Bohème Rose Gold",
        price: 150.00,
        oldPrice: 225.00,
        image1: "https://kalles-5.myshopify.com/cdn/shop/files/p24-11_ec0dcf2b-dcc4-48cf-8b3e-71c6945984db.jpg?v=1717404614&width=360",
        image2: "https://kalles-5.myshopify.com/cdn/shop/files/p24-12_b2546235-782d-4fa9-88e8-c63282bb6178.jpg?v=1717404614&width=360",
        badge: "-33%",
        badgeColor: "bg-[#ff4e00]",
        colors: ["#fbcfe8", "#000"]
    },
    {
        id: 7,
        name: "Cream women pants",
        price: 132.00,
        image1: "https://kalles-5.myshopify.com/cdn/shop/files/jbran4197212122_q3_2-0_9638778a-2964-45a4-a3b4-082727699a7a.jpg?v=1717404452&width=360",
        image2: "https://kalles-5.myshopify.com/cdn/shop/files/jbran4197212122_q1_2-0_dfc90e0a-387b-4025-973f-f6c5468fd041.jpg?v=1717404452&width=360"
    },
    {
        id: 8,
        name: "Black mountain hat",
        price: 188.00,
        image1: "https://kalles-5.myshopify.com/cdn/shop/files/5-1_952def73-ea55-44e5-950c-4283004f72e3.png?v=1746467358&width=360",
        image2: "https://kalles-5.myshopify.com/cdn/shop/files/5-2_07311eca-89ee-4f69-a680-277f83660c3e.png?v=1746467389&width=360"
    }
];

const ProductCard = ({ product }) => {
    return (
        <div className="group cursor-pointer">
            <div className="relative overflow-hidden mb-4 bg-[#f6f6f6]">
                {/* Images */}
                <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                        src={product.image1}
                        alt={product.name}
                        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                    />
                    <img
                        src={product.image2}
                        alt={product.name}
                        className="absolute inset-0 w-full h-full object-cover transition-all duration-500 scale-100 group-hover:scale-105 opacity-0 group-hover:opacity-100"
                    />
                </div>

                {/* Badges */}
                {product.badge && (
                    <div className={`absolute top-4 right-4 ${product.badgeColor} text-white text-[11px] font-bold w-10 h-10 rounded-full flex items-center justify-center uppercase leading-none`}>
                        {product.badge}
                    </div>
                )}

                {/* Countdown Timer */}
                {product.timer && (
                    <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[11px] py-1.5 text-center font-medium">
                        {product.timer}
                    </div>
                )}

                {/* Left Side Icons */}
                <div className="absolute top-4 left-4 flex flex-col gap-2 transition-all duration-300 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0">
                    <button className="bg-white p-2.5 rounded-full hover:bg-[#43D1F0] hover:text-white transition-colors shadow-sm">
                        <Heart size={18} strokeWidth={1.5} />
                    </button>
                    <button className="bg-white p-2.5 rounded-full hover:bg-[#43D1F0] hover:text-white transition-colors shadow-sm">
                        <RefreshCw size={18} strokeWidth={1.5} />
                    </button>
                </div>

                {/* Center Buttons */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 transition-all duration-300 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                    <button className="bg-white text-black px-8 py-3 rounded-full text-[13px] font-bold hover:bg-[#222] hover:text-white transition-all duration-300 translate-y-4 group-hover:translate-y-0 w-[80%] max-w-[180px]">
                        Quick view
                    </button>
                    <button className="bg-[#43D1F0] text-white px-8 py-3 rounded-full text-[13px] font-bold hover:bg-[#222] transition-all duration-300 translate-y-4 group-hover:translate-y-0 w-[80%] max-w-[180px]">
                        Quick add
                    </button>
                </div>

                {/* Bottom Left Sizes */}
                {product.sizes && (
                    <div className="absolute bottom-5 left-5 text-white text-[12px] font-bold transition-all duration-300 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
                        {product.sizes.join(', ')}
                    </div>
                )}
            </div>

            {/* Product Info */}
            <div>
                <h3 className="text-[14px] font-medium text-[#222] mb-1 group-hover:text-[#43D1F0] transition-colors">
                    {product.name}
                </h3>
                <div className="flex gap-2 items-center">
                    {product.oldPrice && (
                        <span className="text-gray-400 line-through text-[14px]">
                            Dhs. {product.oldPrice.toFixed(2)}
                        </span>
                    )}
                    <span className={`text-[14px] font-semibold ${product.oldPrice ? 'text-[#ff4e00]' : 'text-gray-600'}`}>
                        Dhs. {product.price.toFixed(2)}
                    </span>
                </div>
            </div>
        </div>
    );
};

const Section3 = () => {
    return (
        <section className="py-16 -mt-8 lg:mt-16 px-4 max-w-[1240px] mx-auto overflow-hidden">
            {/* Header */}
            <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-4 mb-2">
                    <div className="h-[1px] w-12 bg-black"></div>
                    <h2 className="text-[22px] font-bold tracking-[3px] uppercase">TRENDING</h2>
                    <div className="h-[1px] w-12 bg-black"></div>
                </div>
                <p className="text-gray-500 italic font-serif text-[15px]">Top view in this week</p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-16">
                <button className="px-10 py-3 border-2 border-gray-900 rounded-full text-[14px] font-bold hover:bg-[#222] hover:text-white hover:border-[#222] transition-all duration-300">
                    Load more
                </button>
            </div>
        </section>
    );
};

export default Section3;
