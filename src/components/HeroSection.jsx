import React from 'react';

const HeroSection = () => {
    return (
        <div className="relative my-0 overflow-hidden bg-[#F8F4ED]">
            <div
                className="w-full aspect-[1280/853] bg-cover bg-center"
                style={{ backgroundImage: `url('/images/collage.jpg')` }}
            >
            </div>
        </div>
    );
};

export default HeroSection;