import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBg from '../assets/hero-bg.jpg';

export default function Hero({ fadeInUp }) {
return (
<section className="relative h-[85vh] flex items-center justify-center bg-stone-900 text-white px-4 overflow-hidden">
<motion.div
initial={{ scale: 1.05, opacity: 0 }}
animate={{ scale: 1, opacity: 0.65 }}
transition={{ duration: 1.2, ease: "easeOut" }}
className="absolute inset-0 bg-cover bg-center bg-no-repeat"
style={{ backgroundImage: `url(${heroBg})` }}
></motion.div>

<div className="absolute inset-0 bg-black/35"></div>

<motion.div
initial="hidden"
animate="visible"
variants={fadeInUp}
className="relative text-center max-w-4xl space-y-4 z-10"
>
{/* Subtitle / Tagline Block */}
<div className="space-y-0.5">
<span className="text-amber-200/95 text-3xl md:text-4xl font-serif italic tracking-wide block drop-shadow-lg mb-1">
“Where Art Meets Wine”
</span>
<span className="text-amber-400 text-sm md:text-base tracking-[0.35em] uppercase block font-semibold drop-shadow-md">
Elegance in Every Bottle
</span>
</div>

{/* Main Heading */}
<h1 className="text-6xl md:text-7xl font-serif leading-tight drop-shadow-lg pt-2 text-white">
Crafted with Artistry & Passion
</h1>

<p className="text-stone-100 font-light text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md leading-relaxed">
Discover our fine collection of Austrian wines inspired by Gustav Klimt's iconic artistic vision.
</p>

<motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="pt-6">
<a
href="#collection"
className="inline-flex items-center gap-2 bg-amber-800 hover:bg-amber-900 text-white px-9 py-4 uppercase text-sm tracking-widest transition duration-300 shadow-xl"
>
Explore Collection <ArrowRight size={18} />
</a>
</motion.div>
</motion.div>


</section>
);
}

