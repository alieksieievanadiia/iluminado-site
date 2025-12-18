import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const MirrorPage = () => {
    return (
        <div className="min-h-screen bg-[#FDFCFB] text-[#333333] flex flex-col font-sans text-left">
            <Header />
            <main className="flex-grow">

                {/* 1. ГЕРОЙ-СЕТКА (3 фото) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0 w-full mb-16">
                    <img src="/images/mirror_1.jpg" className="w-full h-[70vh] object-cover" alt="Mirror 1" />
                    <img src="/images/mirror_2.jpg" className="w-full h-[70vh] object-cover" alt="Mirror 2" />
                    <img src="/images/mirror_3.jpg" className="w-full h-[70vh] object-cover" alt="Mirror 3" />
                </div>

                {/* 2. ОПИСАНИЕ */}
                <section className="container mx-auto px-4 md:px-12 mb-32">
                    <h1 className="text-5xl font-serif mb-8 text-[#8B4513]">The Mirror</h1>
                    <div className="max-w-4xl">
                        <h2 className="text-xs font-bold mb-4 uppercase tracking-[0.2em] text-gray-400 italic">Concept</h2>
                        <p className="text-3xl font-serif leading-snug mb-8 italic text-[#555]">
                            "A reflection of natural textures and organic boundaries."
                        </p>
                        <p className="text-lg text-gray-700">
                            ILUMINADO takes its name from the idea of revealing essence — a moment of calm, purity, and quiet presence. This mirror becomes a luminous window, framed by natural fibers
                            that breathe movement and lightness. The woven raffia creates an organic, sun-like aura that surrounds the reflection with texture and life.

                            More than a mirror, it is an object that subtly brightens any space. Its expansive, nature-inspired frame adds depth, warmth, and an artisanal softness that gently transforms the
                            atmosphere.

                            Versatile and expressive, it adapts easily to living rooms, bedrooms, entryways, or serene resting areas. It can stand as a focal point or complement a collection of natural
                            elements. Wherever it is placed, ILUMINADO mirror brings a sense of balance, simplicity, and tranquil luminosity.
                        </p>

                        {/* Характеристики */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-gray-100 pt-10 mt-10 uppercase text-[13px] tracking-widest">
                            <div className="space-y-4">
                                <p><span className="font-bold text-[#8B4513] mb-2">Material</span><br/>Glass, hand-woven jute, wood</p>
                                <p><span className="font-bold text-[#8B4513] mb-2">Use</span><br/>Indoor wall mounting</p>
                            </div>
                            <div className="space-y-4">
                                <p><span className="font-bold text-[#8B4513] mb-2">Dimensions</span><br/>Diameter 60 cm</p>
                                <p><span className="font-bold text-[#8B4513] mb-2">Designer</span><br/>Nadiia Alieksieieva</p>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
};

export default MirrorPage;