import React from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const objectData = {
    lamp: {
        title: "The Lamp",
        mainIdea: "The main idea is catching light, holding a moment of warmth, softness, and quiet glow.",
        description: "This lamp is a statement of natural harmony and handcrafted sensitivity. Its woven shade captures the spirit of organic texture, creating a living interplay of shadow and light. With it, a space begins to radiate calm, intimacy, and atmospheric depth. The lamp’s combination of natural materials, sculptural form, and gentle illumination makes it suitable for multiple settings. It can be used as an ambient light piece, a bedside lamp, or a decorative object that transforms the mood of a room.",
        specs: {
            material: "natural fibers (raffia), clay base, LED light",
            use: "indoor only. Gentle ambient illumination.",
            dimensions: "height 28 cm",
            productionTime: "2 weeks",
            designer: "Nadiia Alieksieieva"
        },
        // Пути к картинкам из твоих файлов
        heroImages: ['/images/lamp_1.jpg', '/images/lamp_2.jpg', '/images/lamp_3.jpg'],
        sketches: '/images/sketches.png',
        development: ['/images/dev_1.jpg', '/images/dev_2.jpg', '/images/dev_3.jpg', '/images/dev_4.jpg'],
        prototypes: ['/images/proto_1.jpg', '/images/proto_2.jpg']
    },
    mirror: {
        title: "The Mirror",
        mainIdea: "Reflecting nature through woven textures.",
        description: "Full description for mirror goes here...",
        specs: { material: "wood, jute", use: "indoor", designer: "Nadiia Alieksieieva" },
        heroImages: ['/images/mirror.jpg', '/images/mirror_2.jpg', '/images/mirror_3.jpg'],
        sketches: '/images/mirror_sketches.png',
        development: [],
        prototypes: []
    },
    curtain: {
        title: "The Curtain",
        mainIdea: "Playing with shadows and natural flax.",
        description: "Full description for curtain goes here...",
        specs: { material: "organic linen", use: "indoor", designer: "Nadiia Alieksieieva" },
        heroImages: ['/images/material.jpg', '/images/mat2.jpg', '/images/basket.jpg'],
        sketches: '/images/curtain_sketches.png',
        development: [],
        prototypes: []
    }
};

function ObjectPage() {
    const { type } = useParams();
    const data = objectData[type] || objectData.lamp;

    return (
        <div className="min-h-screen bg-[#F8F4ED] text-[#333333] flex flex-col font-sans">
            <Header />

            <main className="flex-grow">
                {/* 1. ГЕРОЙ-СЕТКА (Картинки в упор) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0 w-full mb-16">
                    {data.heroImages.map((src, i) => (
                        <img key={i} src={src} className="w-full h-[60vh] object-cover" alt={`${data.title} view ${i}`} />
                    ))}
                </div>

                {/* 2. ИНФОРМАЦИЯ И ТЕКСТ (Выравнивание слева) */}
                <section className="container mx-auto px-4 md:px-12 mb-20">
                    <div className="max-w-4xl text-left">
                        <h1 className="text-5xl font-serif mb-8 text-[#A0522D]">{data.title}</h1>

                        <div className="mb-10">
                            <h2 className="text-xl font-bold mb-4 uppercase tracking-widest text-gray-500 italic">The Idea</h2>
                            <p className="text-2xl font-serif leading-relaxed mb-6 italic">"{data.mainIdea}"</p>
                            <p className="text-lg leading-relaxed text-gray-700">{data.description}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-200 pt-10">
                            <div className="space-y-4 text-sm tracking-wide uppercase">
                                <p><span className="font-bold text-[#A0522D]">Material:</span> {data.specs.material}</p>
                                <p><span className="font-bold text-[#A0522D]">Use:</span> {data.specs.use}</p>
                                <p><span className="font-bold text-[#A0522D]">Dimensions:</span> {data.specs.dimensions}</p>
                            </div>
                            <div className="space-y-4 text-sm tracking-wide uppercase">
                                <p><span className="font-bold text-[#A0522D]">Production Time:</span> {data.specs.productionTime}</p>
                                <p><span className="font-bold text-[#A0522D]">Designer:</span> {data.specs.designer}</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. ЭСКИЗЫ (SKETCHES) */}
                <section className="bg-white py-20 mb-20 shadow-inner">
                    <div className="container mx-auto px-4 text-left">
                        <h2 className="text-4xl font-serif mb-12 italic text-center md:text-left">Sketches</h2>
                        <img src={data.sketches} className="w-full h-auto max-w-5xl mx-auto md:mx-0 shadow-sm" alt="Design sketches" />
                    </div>
                </section>

                {/* 4. ПРОЦЕСС (DEVELOPMENT) */}
                <section className="container mx-auto px-4 mb-20 text-left">
                    <h2 className="text-4xl font-serif mb-12 italic">Development</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {data.development.map((src, i) => (
                            <img key={i} src={src} className="w-full aspect-[3/4] object-cover shadow-md hover:scale-105 transition-transform" alt="Development stage" />
                        ))}
                    </div>
                </section>

                {/* 5. ПРОТОТИПЫ (PROTOTYPES) */}
                {data.prototypes.length > 0 && (
                    <section className="container mx-auto px-4 mb-20 text-left">
                        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-20">
                            <img src={data.prototypes[0]} className="w-full md:w-1/3 h-auto shadow-lg" alt="Prototype 1" />
                            <h2 className="text-7xl md:text-9xl font-bold opacity-10 select-none uppercase">Prototypes</h2>
                            <img src={data.prototypes[1]} className="w-full md:w-1/3 h-auto shadow-lg" alt="Prototype 2" />
                        </div>
                    </section>
                )}
            </main>

            <Footer />
        </div>
    );
}

export default ObjectPage;