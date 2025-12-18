import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CurtainPage = () => {
    return (
        <div className="min-h-screen bg-[#FDFCFB] text-[#333333] flex flex-col font-sans text-left">
            <Header />
            <main className="flex-grow">

                {/* 1. ГЕРОЙ-СЕТКА (3 фото штор в упор) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0 w-full mb-16">
                    {/* Убедитесь, что эти картинки есть в папке images или замените на свои */}
                    <img src="/images/curtain_1.jpg" className="w-full h-[70vh] object-cover" alt="Curtain View 1" />
                    <img src="/images/curtain_2.jpg" className="w-full h-[70vh] object-cover" alt="Curtain View 2" />
                    <img src="/images/curtain_3.jpg" className="w-full h-[70vh] object-cover" alt="Curtain View 3" />
                </div>

                {/* 2. ОПИСАНИЕ (Идея и текст) */}
                <section className="container mx-auto px-4 md:px-12 mb-20">
                    <h1 className="text-5xl font-serif mb-8 text-[#8B4513]">The Curtain</h1>
                    <div className="max-w-4xl">
                        <h2 className="text-xs font-bold mb-4 uppercase tracking-[0.2em] text-gray-400 italic">Concept</h2>
                        <p className="text-3xl font-serif leading-snug mb-8 italic text-[#555]">
                            "Translucent layers that play with daylight, breathing with the wind."
                        </p>
                        <p className="text-lg text-gray-700 mb-6">
                            ILUMINADO takes its name from the act of filtering light — shaping it gently as it enters a space. This curtain is a quiet expression of harmony between material and illumination. Its woven surface softens brightness, transforming daylight into a subtle play of glow and shadow. More than a functional element, it becomes a mediator of atmosphere, allowing interiors to breathe with warmth, calm, and luminous intimacy.

                            The ILUMINADO curtain is a composition of natural raffia and serrapilheira, where texture and light work in quiet balance. Its material layering gently filters daylight, making it suitable for a variety of settings. Whether used to soften natural light in living spaces, or subtly transform the atmosphere of a room, acting as a luminous boundary, shaping mood through shadow, warmth, and tactile presence.

                        </p>

                        {/* ХАРАКТЕРИСТИКИ */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-gray-100 pt-10 mt-10 uppercase text-[13px] tracking-widest">
                            <div className="space-y-4">
                                <p><span className="font-bold text-[#8B4513]">Material:</span> 100% organic hand-woven linen</p>
                                <p><span className="font-bold text-[#8B4513]">Use:</span> window draping, space divider</p>
                            </div>
                            <div className="space-y-4">
                                <p><span className="font-bold text-[#8B4513]">Dimensions:</span> custom size / standard 300x280 cm</p>
                                <p><span className="font-bold text-[#8B4513]">Designer:</span> Nadiia Alieksieieva</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. ЭСКИЗЫ (Sketches) */}
                <section className="bg-[#F8F4ED] py-20 mb-20">
                    <div className="container mx-auto px-4">
                        <h2 className="text-4xl font-serif mb-12 italic">Sketches</h2>
                        <img src="/images/curtain_sketches.png" className="w-full h-auto max-w-6xl shadow-sm" alt="Curtain Sketches" />
                    </div>
                </section>

                {/* 4. ФИНАЛЬНЫЕ ОБЪЕКТЫ (Prototypes/Final) */}
                <section className="container mx-auto px-4 mb-32">
                    <h2 className="text-4xl font-serif mb-12 italic">Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                        <img src="/images/curtain_proto_1.jpg" className="w-full object-cover aspect-square md:aspect-[4/3]" alt="Detail 1" />
                        <img src="/images/curtain_proto_2.jpg" className="w-full object-cover aspect-square md:aspect-[4/3]" alt="Detail 2" />
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default CurtainPage;