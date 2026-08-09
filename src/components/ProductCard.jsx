import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function ProductCard({ wine, fadeInUp }) {
return (
<motion.div
variants={fadeInUp}
whileHover={{ y: -8 }}
transition={{ duration: 0.4 }}
className="group bg-[#f8f6f0] p-6 border border-stone-200 flex flex-col justify-between shadow-sm hover:shadow-xl transition-shadow duration-300"
>
<div>
<div className="flex justify-between items-start mb-2">
<span className="text-3xl font-serif text-stone-400 font-light">{wine.number}</span>
<span className="text-xs text-stone-500 uppercase tracking-widest bg-stone-200/60 px-2 py-1">{wine.type}</span>
</div>

<div className="relative overflow-hidden my-4 bg-stone-100 h-80 flex items-center justify-center">
<motion.img
whileHover={{ rotateY: 360, scale: 1.05 }}
transition={{ duration: 1.2, ease: "easeInOut" }}
src={wine.image}
alt={wine.name}
className="h-full object-contain cursor-pointer"
/>
<button className="absolute top-3 right-3 p-2 bg-white/80 rounded-full hover:bg-white text-stone-700 transition">
<Heart size={18} />
</button>
</div>

<span className="text-[11px] text-stone-400 uppercase tracking-widest">{wine.year}</span>
<h3 className="text-2xl font-serif font-medium mt-1 text-stone-900">{wine.name}</h3>
<p className="text-xs text-stone-600 mt-2 italic">{wine.notes}</p>
<p className="text-xs text-stone-500 mt-3 leading-relaxed">{wine.description}</p>
</div>

<motion.button
whileTap={{ scale: 0.97 }}
className="w-full mt-6 bg-stone-900 hover:bg-amber-900 text-white py-3 text-xs uppercase tracking-widest transition-colors duration-300"
>
Add to Cart
</motion.button>
</motion.div>
);
}

