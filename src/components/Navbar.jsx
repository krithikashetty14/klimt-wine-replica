import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
const [isMenuOpen, setIsMenuOpen] = useState(false);

return (
<>
<div className="bg-[#1c1917] text-amber-100 text-xs py-2 text-center tracking-widest uppercase">
Complimentary shipping on orders over $150
</div>

<nav className="sticky top-0 z-50 bg-[#f3f0e8]/90 backdrop-blur-md border-b border-stone-300">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="flex justify-between items-center h-20">
<button
onClick={() => setIsMenuOpen(!isMenuOpen)}
className="md:hidden p-2 text-stone-700"
>
{isMenuOpen ? <X size={24} /> : <Menu size={24} />}
</button>

<motion.div
initial={{ opacity: 0, x: -20 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 0.6 }}
className="text-2xl font-serif tracking-widest font-bold uppercase"
>
Klimt Wine
</motion.div>

<div className="hidden md:flex space-x-8 text-sm uppercase tracking-wider font-medium text-stone-700">
{["Collection", "Our Heritage", "Contact"].map((item, index) => (
<a key={index} href={`#${item.toLowerCase().replace(" ", "")}`} className="hover:text-amber-800 transition duration-300">
{item}
</a>
))}
</div>

<div className="flex items-center space-x-4">
<button className="p-2 hover:text-amber-800 transition duration-300"><Search size={20} /></button>
<button className="p-2 hover:text-amber-800 relative transition duration-300">
<ShoppingBag size={20} />
<span className="absolute top-1 right-1 bg-amber-800 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
</button>
</div>
</div>
</div>

{isMenuOpen && (
<motion.div
initial={{ opacity: 0, height: 0 }}
animate={{ opacity: 1, height: "auto" }}
className="md:hidden bg-[#f3f0e8] border-b border-stone-300 px-4 pt-2 pb-6 space-y-3 text-sm font-medium uppercase tracking-wider"
>
<a href="#collection" className="block py-2 border-b border-stone-200">Collection</a>
<a href="#ourheritage" className="block py-2 border-b border-stone-200">Our Heritage</a>
<a href="#contact" className="block py-2">Contact</a>
</motion.div>
)}
</nav>
</>
);
}

