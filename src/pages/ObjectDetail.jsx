// iluminado-site/src/pages/ObjectDetail.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Данные о продуктах, адаптированные под сайт-визитку
const allObjects = {
    'woven-lamp': {
        name: 'Artisan Woven Lamp',
        concept: 'Light and Nature Transformed',
        story: "This lamp is the cornerstone of our collection, representing the merger of ancestral weaving techniques and modern Scandinavian design. The natural fiber, ethically sourced from local cooperatives, is intricately woven around a hand-formed clay base. It is a story of slow craft, where each curve and texture tells of the artisan's dedication to harmony and gentle light. It takes three days to complete one piece.",
        materials: "Organic Jute, Hand-fired Terracotta",
        designer: "Elena V.",
        image: '/images/lamp.jpg'
    },
    'feather-mirror': {
        name: 'Bohemian Feather Mirror',
        concept: 'Reflection of Wilderness',
        story: "Inspired by the wild coastal landscapes, the mirror’s frame is adorned with collected shed feathers, sanitized and arranged to create a sunburst effect. This piece is about capturing natural movement and texture, bringing an untamed, yet elegant, element into a controlled space. It’s a celebration of raw beauty and sustainable material use.",
        materials: "Reclaimed Wood, Ethically Sourced Feathers",
        designer: "Marcus R.",
        image: '/images/mirror.jpg'
    },
    // Добавьте остальные объекты здесь...
};


function ObjectDetail() {
    const { objectId } = useParams();
    const object = allObjects[objectId];

    if (!object) {
        return (
            <div className="min-h-screen bg-light-bg text-text-dark flex flex-col justify-center items-center">
                <Header />
                <div className="text-center py-16 flex-grow">
                    <h1 className="text-4xl font-serif mb-4">Object Not Found</h1>
                    <Link to="/" className="text-primary-brown hover:underline">← Go to Homepage</Link>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-light-bg text-text-dark flex flex-col justify-between">
            <Header />
            <main className="container mx-auto px-4 md:px-8 py-12 flex-grow">

                {/* Заголовок объекта */}
                <h1 className="text-5xl md:text-7xl font-heading text-center text-primary-brown mb-12 tracking-wide leading-tight">
                    {object.name}
                </h1>

                <div className="flex flex-col md:flex-row gap-8 md:gap-12">

                    {/* Изображение */}
                    <div className="w-full md:w-1/2 relative overflow-hidden shadow-2xl rounded-lg">
                        <img
                            src={object.image}
                            alt={object.name}
                            className="w-full h-auto object-cover"
                        />
                    </div>

                    {/* Детали и история */}
                    <div className="w-full md:w-1/2 text-left">
                        <h2 className="text-3xl font-serif mb-4 text-text-dark">
                            Concept: {object.concept}
                        </h2>

                        <p className="text-lg text-gray-700 mb-6 leading-relaxed border-l-4 border-primary-brown pl-4 italic">
                            "Each piece is a celebration of slow craft and sustainable design."
                        </p>

                        <p className="text-base md:text-lg text-text-dark mb-8 leading-relaxed">
                            {object.story}
                        </p>

                        <div className="border-t border-b border-gray-300 py-4">
                            <p className="text-md mb-2">
                                <strong className="text-primary-brown">Designer:</strong> {object.designer}
                            </p>
                            <p className="text-md">
                                <strong className="text-primary-brown">Materials:</strong> {object.materials}
                            </p>
                        </div>

                        <Link to="/" className="block mt-8 text-primary-brown hover:underline font-semibold">
                            ← Explore other objects
                        </Link>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default ObjectDetail;