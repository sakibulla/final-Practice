import React from 'react';

const Reviews = () => {
    const testimonials = [
        {
            name: "Sarah Chen",
            role: "Product Designer at Stripe",
            image: "https://randomuser.me/api/portraits/women/44.jpg",
            text: "This product completely transformed how we design interfaces. The speed and quality are unmatched.",
            rating: 5
        },
        {
            name: "Marcus Okoro",
            role: "CEO at Nova Labs",
            image: "https://randomuser.me/api/portraits/men/32.jpg",
            text: "We've tried many tools, but this one actually delivers on its promises. Our team productivity increased by 40%.",
            rating: 5
        },
        {
            name: "Elena Rodriguez",
            role: "Marketing Director at Lumina",
            image: "https://randomuser.me/api/portraits/women/68.jpg",
            text: "The attention to detail and customer support is phenomenal. Best investment we've made this year.",
            rating: 5
        }
    ];

    return (
        <div className="py-24 bg-gray-950">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold text-white mb-4">Loved by Real People</h2>
                    <p className="text-gray-400 text-xl">Don't just take our word for it</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-gray-900/50 border border-gray-800 rounded-3xl p-8 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-2"
                        >
                            <div className="flex gap-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <span key={i} className="text-yellow-400 text-2xl">★</span>
                                ))}
                            </div>

                            <p className="text-gray-300 text-lg leading-relaxed mb-8">
                                "{testimonial.text}"
                            </p>

                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-12 h-12 rounded-full object-cover ring-2 ring-purple-500/30"
                                />
                                <div>
                                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Reviews;