// iluminado-site/src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-text-dark text-light-bg py-10 mt-16">
            <div className="container mx-auto px-4 md:px-8 text-center">
                <h3 className="text-4xl font-heading mb-6 tracking-wide">iluminado</h3>
                <nav className="mb-8">
                    <ul className="flex justify-center space-x-6 md:space-x-10 text-md md:text-lg">
                        {/* Оставляем только важные ссылки */}
                        <li><Link to="/lamp" className="hover:text-primary-brown transition duration-300">About Lamp</Link></li>
                        <li><Link to="/journal" className="hover:text-primary-brown transition duration-300">Journal</Link></li>
                        <li><Link to="/contact" className="hover:text-primary-brown transition duration-300">Contact</Link></li>
                    </ul>
                </nav>
                <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} Iluminado. All rights reserved. Designed by [Your Name].</p>
            </div>
        </footer>
    );
};

export default Footer;