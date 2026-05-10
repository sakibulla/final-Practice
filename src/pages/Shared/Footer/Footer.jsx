import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-black text-gray-400 py-20 border-t border-gray-900">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">

                    {/* Services */}
                    <div>
                        <h6 className="text-white font-semibold text-lg mb-5">Services</h6>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-white transition-colors">Branding</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">UI/UX Design</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Marketing</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Development</a></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h6 className="text-white font-semibold text-lg mb-5">Company</h6>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h6 className="text-white font-semibold text-lg mb-5">Legal</h6>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>

                    {/* Explore */}
                    <div>
                        <h6 className="text-white font-semibold text-lg mb-5">Explore</h6>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Enterprise</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h6 className="text-white font-semibold text-lg mb-5">Follow Us</h6>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="lg:col-span-1">
                        <h6 className="text-white font-semibold text-lg mb-5">Stay Updated</h6>
                        <p className="text-sm mb-4">Get the latest updates and offers.</p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="bg-gray-900 border border-gray-800 rounded-l-2xl px-5 py-3 text-sm focus:outline-none focus:border-purple-500 w-full"
                            />
                            <button className="bg-purple-600 hover:bg-purple-500 px-6 rounded-r-2xl font-medium transition-colors">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-sm">
                    <p>© 2026 YourCompany. All rights reserved.</p>
                    <p className="mt-3 md:mt-0">Made with ❤️ for great design</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;