// iluminado-site/src/pages/ProductDetail.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const allProducts = {
    'woven-lamp': {
        name: 'Artisan Woven Lamp',
        description: 'A beautifully handwoven lamp, crafted from sustainable natural fibers. It casts a warm, ambient glow, perfect for creating a cozy atmosphere in any room. Each piece is unique.',
        price: '€189.00',
        image: '/images/lamp.jpg'
    },
    'feather-mirror': {
        name: 'Bohemian Feather Mirror',
        description: 'An exquisite mirror framed with ethically sourced feathers, bringing a touch of bohemian elegance and natural texture to your living space. A statement piece that reflects light and beauty.',
        price: '€145.00',
        image: '/images/mirror.jpg'
    },
    'natural-fibers': {
        name: 'Organic Natural Fibers Set',
        description: 'A collection of raw, organic natural fibers, ideal for crafters and designers. Sourced responsibly, these materials embody the purity and beauty of nature, ready for your next project.',
        price: '€55.00',
        image: '/images/material.jpg'
    },
    'craft-fabric': {
        name: 'Textured Craft Fabric',
        description: 'High-quality, hand-loomed fabric with a rich texture, perfect for home decor, upholstery, or fashion. Its natural tones blend seamlessly with various interior styles.',
        price: '€75.00',
        image: '/images/mat2.jpg'
    },
    'clay-vessels': {
        name: 'Hand-formed Clay Vessels',
        description: 'A set of rustic, hand-formed clay vessels, inspired by ancient pottery techniques. Each vessel tells a story, perfect for decorative display or as unique planters.',
        price: '€120.00',
        image: '/images/clay.jpg'
    },
    'woven-basket': {
        name: 'Artisanal Storage Basket',
        description: 'A durable and stylish handwoven basket, ideal for storage or as a decorative accent. Made from resilient natural materials, it adds warmth and organization to any room.',
        price: '€85.00',
        image: '/images/basket.jpg'
    },
};


function ProductDetail() {
    const { productId } = useParams();
    const product = allProducts[productId];

    if (!product) {
        return (
            <div className="min-h-screen bg-light-bg text-text-dark flex flex-col justify-between">
                <Header />
                <div className="container mx-auto px-4 py-16 text-center flex-grow flex flex-col justify-center">
                    <h1 className="text-4xl font-serif mb-4">Product Not Found</h1>
                    <Link to="/" className="inline-block px-8 py-3 bg-primary-brown text-white font-semibold rounded-lg hover:bg-opacity-90 transition duration-300">
                        Go to Homepage
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-light-bg text-text-dark flex flex-col justify-between">
            <Header />
            <main className="container mx-auto px-4 md:px-8 py-12 flex-grow">
                <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
                    {/* Product Image */}
                    <div className="w-full md:w-1/2 lg:w-2/5 relative overflow-hidden rounded-lg shadow-xl">
                        <img
                            src={product.image || '/images/placeholder_product.jpg'}
                            alt={product.name}
                            className="w-full h-auto object-cover transform hover:scale-105 transition duration-500 ease-in-out"
                        />
                    </div>

                    {/* Product Details */}
                    <div className="w-full md:w-1/2 lg:w-3/5 text-center md:text-left">
                        <h1 className="text-4xl md:text-5xl font-serif text-primary-brown mb-4 tracking-wide leading-tight">
                            {product.name}
                        </h1>
                        <p className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
                            {product.price}
                        </p>
                        <p className="text-base md:text-lg text-gray-700 mb-8 leading-relaxed">
                            {product.description}
                        </p>
                        <button className="px-10 py-4 bg-primary-brown text-white font-bold text-lg rounded-full hover:bg-opacity-90 active:scale-95 transition duration-300 shadow-md">
                            Add to Cart
                        </button>
                        <Link to="/" className="block mt-6 text-primary-brown hover:underline text-md">
                            ← Back to all products
                        </Link>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default ProductDetail;