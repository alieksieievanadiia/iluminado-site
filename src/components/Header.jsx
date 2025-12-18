import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="bg-[#F8F4ED] py-8 border-b border-gray-100">
            <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
                <Link to="/" className="text-4xl md:text-5xl font-serif tracking-tighter text-[#333]">iluminado</Link>
                <nav className="space-x-8 text-sm uppercase tracking-widest text-gray-500">
                    <Link to="/" className="hover:text-[#A0522D]">Home</Link>
                    <Link to="/lamp" className="hover:text-[#A0522D]">About</Link>
                    <span className="cursor-pointer hover:text-[#A0522D]">Contact</span>
                </nav>
            </div>
        </header>
    );
};

export default Header;