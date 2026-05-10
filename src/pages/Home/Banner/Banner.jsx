import React from 'react';

const Banner = () => {
    return (
        <div className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">

            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:50px_50px]"></div>

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tighter mb-6">
                    Build Something <span className="bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">Amazing</span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto">
                    Create stunning experiences with beautiful design and powerful functionality.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        className="px-8 py-4 bg-white text-black font-semibold rounded-2xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 active:scale-95 text-lg"
                    >
                        Get Started Free
                    </button>

                    <button
                        className="px-8 py-4 border border-white/50 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95 text-lg"
                    >
                        Watch Demo
                    </button>
                </div>

                <div className="mt-12 text-sm text-gray-400 flex items-center justify-center gap-8">
                    <div>✓ Trusted by 50k+ users</div>
                    <div>✓ 14-day free trial</div>
                    <div>✓ No credit card required</div>
                </div>
            </div>

            {/* Subtle bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>
    );
};

export default Banner;