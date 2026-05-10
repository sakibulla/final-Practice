import React from 'react';

const About = () => {
    return (
        <div className="bg-black text-white">

            {/* Hero Section */}
            <div className="pt-32 pb-20 bg-gradient-to-br from-zinc-950 via-black to-black relative overflow-hidden">
                <div className="max-w-5xl mx-auto px-6 text-center">
                    <h1 className="text-6xl md:text-7xl font-bold tracking-tighter mb-6">
                        We craft digital <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">experiences</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto">
                        A small team obsessed with beautiful design, thoughtful engineering, and creating products people love.
                    </p>
                </div>
            </div>

            {/* Story Section */}
            <div className="py-24 border-b border-gray-900">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-semibold mb-8">Our Story</h2>
                            <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
                                <p>
                                    Founded in 2023, we started with a simple belief: great products should feel magical to use.
                                </p>
                                <p>
                                    What began as a small side project quickly grew into a passionate team of designers and engineers dedicated to building tools that don't just work — they delight.
                                </p>
                                <p>
                                    Today, we're proud to help thousands of teams and creators bring their ideas to life with beautiful, intuitive software.
                                </p>
                            </div>
                        </div>

                        <div className="bg-gray-900/50 border border-gray-800 rounded-3xl p-10">
                            <div className="grid grid-cols-2 gap-8 text-center">
                                <div>
                                    <div className="text-5xl font-bold text-purple-400 mb-2">50k+</div>
                                    <div className="text-gray-400">Happy Users</div>
                                </div>
                                <div>
                                    <div className="text-5xl font-bold text-pink-400 mb-2">98%</div>
                                    <div className="text-gray-400">Retention Rate</div>
                                </div>
                                <div>
                                    <div className="text-5xl font-bold text-cyan-400 mb-2">24</div>
                                    <div className="text-gray-400">Countries</div>
                                </div>
                                <div>
                                    <div className="text-5xl font-bold text-amber-400 mb-2">4.9</div>
                                    <div className="text-gray-400">Average Rating</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Values Section */}
            <div className="py-24 bg-zinc-950">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-semibold mb-4">Our Values</h2>
                        <p className="text-gray-400">What drives us every day</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Simplicity First",
                                desc: "We believe less is more. Every feature and pixel must serve a purpose.",
                                icon: "✦"
                            },
                            {
                                title: "Obsessed with Quality",
                                desc: "We ship fast, but never at the cost of craftsmanship and attention to detail.",
                                icon: "★"
                            },
                            {
                                title: "Human Centered",
                                desc: "Technology should feel invisible. We design for real humans, not just users.",
                                icon: "♡"
                            }
                        ].map((value, i) => (
                            <div key={i} className="bg-black border border-gray-800 rounded-3xl p-10 hover:border-purple-500/30 transition-all hover:-translate-y-1">
                                <div className="text-5xl mb-6 text-purple-400">{value.icon}</div>
                                <h3 className="text-2xl font-semibold mb-4">{value.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Final CTA */}
            <div className="py-24 bg-gradient-to-b from-transparent via-purple-950/20 to-transparent text-center">
                <div className="max-w-2xl mx-auto px-6">
                    <h2 className="text-4xl font-bold mb-6">Ready to build something amazing together?</h2>
                    <p className="text-gray-400 mb-10">Let's create the next big thing.</p>
                    <button className="px-10 py-4 bg-white text-black font-semibold rounded-2xl hover:bg-gray-100 transition-all text-lg hover:scale-105 active:scale-95">
                        Get In Touch
                    </button>
                </div>
            </div>
        </div>
    );
};

export default About;