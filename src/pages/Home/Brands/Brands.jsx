import React from 'react';

const Brands = () => {
    const brands = [
        "Stripe", "Vercel", "Notion", "Airbnb",
        "Webflow", "Framer", "Linear", "OpenAI",
        "Figma", "Midjourney"
    ];

    return (
        <div className="py-16 bg-black border-t border-b border-gray-900">
            <div className="max-w-6xl mx-auto px-6">
                <p className="text-center text-gray-400 mb-10 text-sm uppercase tracking-widest">
                    Trusted by the best teams in the world
                </p>

                <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10 opacity-75 hover:opacity-100 transition-opacity duration-500">
                    {brands.map((brand, index) => (
                        <div
                            key={index}
                            className="text-3xl font-bold text-gray-400 hover:text-white transition-colors duration-300"
                        >
                            {brand}
                        </div>
                    ))}
                </div>

                {/* Optional: Scrolling marquee version */}
                {/* Uncomment below if you want a smooth infinite scroll effect */}

                {/* 
                <div className="overflow-hidden mt-12">
                    <div className="flex animate-marquee whitespace-nowrap gap-16">
                        {[...brands, ...brands].map((brand, i) => (
                            <div key={i} className="text-4xl font-bold text-gray-500 hover:text-white transition-colors">
                                {brand}
                            </div>
                        ))}
                    </div>
                </div>
                */}
            </div>
        </div>
    );
};

export default Brands;