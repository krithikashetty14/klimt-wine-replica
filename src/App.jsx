import React from 'react';
import { motion } from 'framer-motion';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';

import bottle1 from './assets/bottle1.png';
import bottle2 from './assets/bottle2.png';
import bottle3 from './assets/bottle3.png';

export default function App() {
const featuredWines = [
{
id: 1,
number: "01",
name: "2023 KLIMT Grüner Veltliner",
type: "Dry White",
year: "2023-2025",
notes: "Citrus, yellow apple, ripe pear, paired with its typical hints of pepper",
description: "A fresh and lively Austrian white with bright citrus, crisp apple and subtle pepper notes.",
image: bottle1
},
{
id: 2,
number: "02",
name: "2022 KLIMT White Blend",
type: "Dry White",
year: "2023-2025",
notes: "Fruity - refreshing - floral flavours - green apple - hint of elderflower",
description: "A smooth, elegant white blend with ripe stone-fruit aromas, gentle florals and a soft, rounded palate.",
image: bottle2
},
{
id: 3,
number: "03",
name: "2021 KLIMT Red Blend",
type: "Dry Red",
year: "2023-2025",
notes: "Dark ruby red - black cherries - ripe plums - dark chocolate - smooth tannins",
description: "A juicy, expressive red blend offering dark berries, soft spices and a velvety finish.",
image: bottle3
}
];

const fadeInUp = {
hidden: { opacity: 0, y: 30 },
visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
hidden: { opacity: 0 },
visible: {
opacity: 1,
transition: { staggerChildren: 0.2 }
}
};

return (
<div className="min-h-screen bg-[#f3f0e8] text-[#2c2a29] font-sans overflow-x-hidden">
<Navbar />
<Hero fadeInUp={fadeInUp} />

<section id="collection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
<motion.div
initial="hidden"
whileInView="visible"
viewport={{ once: true, margin: "-100px" }}
variants={fadeInUp}
className="text-center mb-16"
>
<span className="text-xs uppercase tracking-[0.2em] text-amber-800 font-semibold">Selected Vintages</span>
<h2 className="text-3xl md:text-5xl font-serif mt-2">The Klimt Collection</h2>
</motion.div>

<motion.div
initial="hidden"
whileInView="visible"
viewport={{ once: true, margin: "-100px" }}
variants={staggerContainer}
className="grid grid-cols-1 md:grid-cols-3 gap-10"
>
{featuredWines.map((wine) => (
<ProductCard key={wine.id} wine={wine} fadeInUp={fadeInUp} />
))}
</motion.div>
</section>

<Footer />
</div>
);
}

