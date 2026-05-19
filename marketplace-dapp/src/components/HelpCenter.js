import React from "react";
import { FaWhatsapp, FaTwitter, FaInstagram, FaEnvelope, FaDiscord } from "react-icons/fa";

export default function HelpCenter({ onClose }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white rounded-2xl w-full max-w-lg p-6 relative shadow-2xl">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
                >
                    ✕
                </button>

                <h2 className="text-2xl font-bold text-slate-900 mb-6">Help Center</h2>

                <div className="space-y-6">
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                        <h3 className="font-bold text-blue-900 mb-2">Frequently Asked Questions</h3>
                        <ul className="text-sm text-blue-800 space-y-2">
                            <li>• How do I list an item?</li>
                            <li>• What is the platform fee? (1%)</li>
                            <li>• How do I withdraw my earnings?</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-900 mb-4">Contact Customer Support</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <a href="#" className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
                                <FaEnvelope className="text-red-500" />
                                <span className="text-slate-600 font-medium">Email</span>
                            </a>
                            <a href="#" className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
                                <FaWhatsapp className="text-green-500" />
                                <span className="text-slate-600 font-medium">WhatsApp</span>
                            </a>
                            <a href="#" className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
                                <FaTwitter className="text-blue-400" />
                                <span className="text-slate-600 font-medium">Twitter</span>
                            </a>
                            <a href="#" className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
                                <FaInstagram className="text-pink-500" />
                                <span className="text-slate-600 font-medium">Instagram</span>
                            </a>
                        </div>
                    </div>

                    <div className="text-center pt-4 border-t border-slate-100">
                        <p className="text-xs text-slate-400">Average response time: &lt; 2 hours</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
