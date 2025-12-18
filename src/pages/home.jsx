import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

function Home() {
    const topImages = [
        { src: '/images/mirror.jpg', link: '/mirror', label: 'About Mirror' },
        { src: '/images/lamp.jpg', link: '/lamp', label: 'About Lamp' },
        { src: '/images/material.jpg', link: '/curtain', label: 'About Curtain' }
    ];

    const bottomImages = ['/images/mat2.jpg', '/images/clay.jpg', '/images/basket.jpg'];

    const renderImageSection = (images, isLinkable = false) => (
        <div className="flex flex-row overflow-x-auto snap-x snap-mandatory flex-nowrap md:grid md:grid-cols-3 gap-0 my-0 no-scrollbar">
            {images.map((img, index) => {
                const src = typeof img === 'string' ? img : img.src;
                const link = img.link || '/';
                const label = img.label || '';

                return (
                    <div key={index} className="relative overflow-hidden group flex-shrink-0 w-full snap-center md:w-auto">
                        {isLinkable ? (
                            <Link to={link} className="block">
                                <img src={src} alt={label} className="w-full h-full object-cover aspect-square md:aspect-auto transform group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-white border border-white px-4 py-2 uppercase tracking-widest text-sm">{label}</span>
                                </div>
                            </Link>
                        ) : (
                            <img src={src} className="w-full h-full object-cover aspect-square md:aspect-auto" alt="Showcase" />
                        )}
                    </div>
                );
            })}
        </div>
    );

    return (
        <div className="min-h-screen bg-[#F8F4ED] text-[#333333] font-sans">
            <Header />
            <main className="flex-grow">
                {renderImageSection(topImages, true)}
                <div className="container mx-auto px-4 text-center py-16 max-w-4xl">
                    <p className="text-xl md:text-2xl italic text-[#A0522D] mb-4 font-serif">iluminado — a brand of light and natural harmony.</p>
                    <p className="text-lg text-gray-700">Each iluminado object is light and nature transformed into atmosphere.</p>
                </div>
                <HeroSection />
                {renderImageSection(bottomImages, false)}
                <div className="py-16 flex justify-center">
                    <img src="/images/logo.png" alt="Iluminado Logo" className="w-48 md:w-64 h-auto" />
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default Home;