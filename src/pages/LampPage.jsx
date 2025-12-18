import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const LampPage = () => {
    return (
        <div className="min-h-screen bg-[#FDFCFB] text-[#333333] flex flex-col font-sans">
            <Header />
            <main className="flex-grow">

                {/* Фото-герой 3х1 в упор */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0 w-full mb-16">
                    <img src="/images/lamp_1.jpg" className="w-full h-[70vh] object-cover" alt="Lamp 1" />
                    <img src="/images/lamp_2.jpg" className="w-full h-[70vh] object-cover" alt="Lamp 2" />
                    <img src="/images/lamp_3.jpg" className="w-full h-[70vh] object-cover" alt="Lamp 3" />
                </div>

                {/* Описание (текст слева) */}
                <section className="container mx-auto px-4 md:px-12 mb-20 text-left">
                    <h1 className="text-5xl font-serif mb-8 text-[#8B4513]">The Lamp</h1>
                    <div className="max-w-4xl">
                        <h2 className="text-xs font-bold mb-4 uppercase tracking-[0.2em] text-gray-400 italic">Concept</h2>
                        <p className="text-3xl font-serif leading-snug mb-8 italic text-[#555]">
                            "The main idea is catching light, holding a moment of warmth, softness, and quiet glow."
                        </p>
                        <p className="text-lg text-gray-700 mb-6">
                            This lamp is a statement of natural harmony and handcrafted sensitivity. Its woven shade captures the spirit of organic texture, creating a living interplay of shadow and light.
                        </p>

                        {/* Спецификации */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-gray-100 pt-10 mt-10">
                            <div className="space-y-4 text-[13px] tracking-widest uppercase">
                                <p><span className="font-bold text-[#8B4513]">Material:</span> natural fibers (raffia), clay base, LED light</p>
                                <p><span className="font-bold text-[#8B4513]">Use:</span> indoor only. Gentle ambient illumination.</p>
                            </div>
                            <div className="space-y-4 text-[13px] tracking-widest uppercase">
                                <p><span className="font-bold text-[#8B4513]">Dimensions:</span> height 28 cm</p>
                                <p><span className="font-bold text-[#8B4513]">Designer:</span> Nadiia Alieksieieva</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Эскизы (SKETCHES) */}
                <section className="bg-[#F8F4ED] py-20 mb-20">
                    <div className="container mx-auto px-4 text-left">
                        <h2 className="text-4xl font-serif mb-12 italic">Sketches</h2>
                        <img src="/images/sketches.png" className="w-full h-auto max-w-6xl shadow-sm" alt="Sketches" />
                    </div>
                </section>

                {/* Прототипы (PROTOTYPES) */}
                <section className="container mx-auto px-4 mb-32 text-left">
                    <h2 className="text-4xl font-serif mb-12 italic">Prototypes</h2>
                    <div className="flex flex-col md:flex-row gap-0">
                        <img src="/images/proto_1.jpg" className="w-full md:w-1/2 object-cover aspect-square md:aspect-auto shadow-xl" alt="Proto 1" />
                        <img src="/images/proto_2.jpg" className="w-full md:w-1/2 object-cover aspect-square md:aspect-auto shadow-xl" alt="Proto 2" />
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default LampPage;