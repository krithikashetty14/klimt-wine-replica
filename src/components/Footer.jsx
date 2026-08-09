import React from 'react';

export default function Footer() {
return (
<footer id="contact" className="bg-stone-900 text-stone-400 py-16 border-t border-stone-800">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
<div>
<h4 className="text-white font-serif text-lg mb-4">KLIMT WINE</h4>
<p className="text-stone-400 text-xs leading-relaxed">
Austrian fine winemaking inspired by art and crafted with tradition.
</p>
</div>
<div>
<h5 className="text-white text-xs uppercase tracking-wider mb-4">Quick Links</h5>
<ul className="space-y-2 text-xs">
<li><a href="#collection" className="hover:text-white transition">Shop Collection</a></li>
<li><a href="#ourheritage" className="hover:text-white transition">Our Heritage</a></li>
<li><a href="#contact" className="hover:text-white transition">Contact Us</a></li>
</ul>
</div>
<div>
<h5 className="text-white text-xs uppercase tracking-wider mb-4">Customer Care</h5>
<ul className="space-y-2 text-xs">
<li><a href="#" className="hover:text-white transition">Shipping & Returns</a></li>
<li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
<li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
</ul>
</div>
<div>
<h5 className="text-white text-xs uppercase tracking-wider mb-4">Newsletter</h5>
<p className="text-xs mb-3">Subscribe to receive updates on new releases.</p>
<div className="flex">
<input
type="email"
placeholder="Your email address"
className="bg-stone-800 text-white px-3 py-2 text-xs w-full focus:outline-none focus:ring-1 focus:ring-amber-500"
/>
<button className="bg-amber-800 text-white px-4 text-xs uppercase tracking-wider hover:bg-amber-700 transition">
Join
</button>
</div>
</div>
</div>
</footer>
);
}

