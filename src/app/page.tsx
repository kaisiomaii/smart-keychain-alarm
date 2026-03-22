"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import ModelViewer from "./ModelViewer";
import useScrollAnimation from "./useScrollAnimation";

export default function ProductPage() {
  const [anonymous, setAnonymous] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", feedback: "" });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const modelContainerRef = useRef<HTMLDivElement>(null);

  useScrollAnimation();

  const toggleFullscreen = () => {
    if (!modelContainerRef.current) return;

    if (!isFullscreen) {
      // Enter fullscreen
      if (modelContainerRef.current.requestFullscreen) {
        modelContainerRef.current.requestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      // Exit fullscreen
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  // Listen for fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-zinc-100 dark:from-black dark:to-zinc-900 flex flex-col items-center py-12 px-4">
      {/* Hero Section - Centered */}
      <section className="w-full max-w-4xl flex flex-col items-center text-center mb-20">
        <Image src="/logo1.png" alt="Product Logo" width={120} height={120} className="mb-6" />
        <h1 className="text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-[#21133b] to-[#3b7977] bg-clip-text text-transparent mb-4">
          SafeClick
        </h1>
        <p className="text-xl md:text-2xl text-zinc-700 dark:text-zinc-300 mb-4 max-w-2xl">
          Your Personal Alarm, Always Ready.
        </p>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl">
          A discreet, powerful device to counter threats and alert others instantly.
        </p>
        
      </section>

      {/* Product Overview - Centered */}
      <section className="w-full max-w-3xl mb-16 text-center" data-animate>
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#21133b] to-[#3b7977] bg-clip-text text-transparent">
          Product Overview
        </h2>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          SafeClick is designed for convenience and reliability, combining portability with powerful functionality. Instantly trigger a high-volume alarm to draw attention and signal for help. Its lightweight, durable design makes it ideal for everyday carry.
        </p>
      </section>

      {/* Key Features - Centered Grid */}
      <section className="w-full max-w-4xl mb-16 text-center" data-animate>
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#21133b] to-[#3b7977] bg-clip-text text-transparent">
          Key Features
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto">
          Everything you need for personal safety in one compact device
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white/50 dark:bg-zinc-800/50 backdrop-blur-sm rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#21133b]/10 dark:bg-[#21133b]/30 text-[#21133b] dark:text-[#3b7977] mb-4">
              <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7v6c0 5.25 3.75 10 10 10s10-4.75 10-10V7l-10-5z" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Real-time Tracking</h3>
            <p className="text-zinc-600 dark:text-zinc-400">GPS-enabled location sharing with loved ones</p>
          </div>
          
          <div className="bg-white/50 dark:bg-zinc-800/50 backdrop-blur-sm rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#21133b]/10 dark:bg-[#21133b]/30 text-[#21133b] dark:text-[#3b7977] mb-4">
              <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Ultra Portable</h3>
            <p className="text-zinc-600 dark:text-zinc-400">Lightweight design, easy to carry anywhere</p>
          </div>
          
          <div className="bg-white/50 dark:bg-zinc-800/50 backdrop-blur-sm rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#21133b]/10 dark:bg-[#21133b]/30 text-[#21133b] dark:text-[#3b7977] mb-4">
              <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">One-Click Protection</h3>
            <p className="text-zinc-600 dark:text-zinc-400">Instant alarm activation in emergencies</p>
          </div>
          
          <div className="bg-white/50 dark:bg-zinc-800/50 backdrop-blur-sm rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#21133b]/10 dark:bg-[#21133b]/30 text-[#21133b] dark:text-[#3b7977] mb-4">
              <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M12 8v4l3 3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Easy Setup</h3>
            <p className="text-zinc-600 dark:text-zinc-400">Quick pairing with your smartphone</p>
          </div>
        </div>
      </section>

      {/* How It Works - Centered */}
      <section className="w-full max-w-5xl mb-16 text-center" data-animate>
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#21133b] to-[#3b7977] bg-clip-text text-transparent">
          How It Works
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-12 max-w-2xl mx-auto">
          Three simple steps to complete protection
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white dark:bg-zinc-800/50 rounded-2xl p-8 border border-zinc-200 dark:border-zinc-700 hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#21133b] to-[#3b7977] text-white flex items-center justify-center font-bold text-2xl mb-6 mx-auto">1</div>
            <h3 className="text-xl font-semibold mb-3">Quick Pairing</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              Open the SafeClick app, tap <strong>Add Device</strong>, and scan the QR code or enter Product ID for instant pairing.
            </p>
          </div>
          
          <div className="bg-white dark:bg-zinc-800/50 rounded-2xl p-8 border border-zinc-200 dark:border-zinc-700 hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#21133b] to-[#3b7977] text-white flex items-center justify-center font-bold text-2xl mb-6 mx-auto">2</div>
            <h3 className="text-xl font-semibold mb-3">Connectivity Test</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              Tap <strong>Test Connection</strong> to verify pairing. Your device will vibrate and the app will confirm with your location.
            </p>
          </div>
          
          <div className="bg-white dark:bg-zinc-800/50 rounded-2xl p-8 border border-zinc-200 dark:border-zinc-700 hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#21133b] to-[#3b7977] text-white flex items-center justify-center font-bold text-2xl mb-6 mx-auto">3</div>
            <h3 className="text-xl font-semibold mb-3">Emergency Response</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              Press the correct button <strong>three times</strong> quickly. Your location is instantly shared with emergency contacts.
            </p>
          </div>
        </div>
        
        {/* Emergency Buttons Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-2xl p-8 border border-blue-200 dark:border-blue-800">
          <h3 className="text-2xl font-bold mb-6">Four Dedicated Response Buttons</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 text-center hover:scale-105 transition-transform duration-200">
              <div className="text-4xl mb-2">🛡️</div>
              <div className="font-semibold">Family</div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Alerts family & friends</p>
            </div>
            <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 text-center hover:scale-105 transition-transform duration-200">
              <div className="text-4xl mb-2">👮</div>
              <div className="font-semibold">Police</div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Sends distress signal</p>
            </div>
            <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 text-center hover:scale-105 transition-transform duration-200">
              <div className="text-4xl mb-2">🚑</div>
              <div className="font-semibold">Ambulance</div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Triggers medical response</p>
            </div>
            <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 text-center hover:scale-105 transition-transform duration-200">
              <div className="text-4xl mb-2">🚒</div>
              <div className="font-semibold">Firetruck</div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Activates fire alert</p>
            </div>
          </div>
          <div className="text-center space-y-2">
            <p className="text-sm font-semibold  ">
              ⚡ How to activate: Press the correct button 3 times quickly
            </p>
            <p className="text-sm font-semibold  ">
              🔄 How to cancel: Hold the recently clicked button for 3 seconds
            </p>
          </div>
        </div>
      </section>

      {/* Product Gallery - Centered with Fullscreen Button */}
      <section className="w-full max-w-5xl mb-16 text-center" data-animate>
        <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-[#21133b] to-[#3b7977] bg-clip-text text-transparent">
            Product Gallery
          </h2>
          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#21133b] to-[#3b7977] text-white font-medium hover:scale-105 transition-all duration-200 shadow-md"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {isFullscreen ? "Exit Fullscreen" : "Fullscreen View"}
          </button>
        </div>
        <div 
          ref={modelContainerRef}
          className={`
            flex justify-center items-center rounded-2xl transition-all duration-300
            ${isFullscreen 
              ? 'fixed inset-0 z-50 bg-black/95 p-8 rounded-none' 
              : 'bg-gradient-to-r from-[#21133b]/5 to-[#3b7977]/5 p-8'
            }
          `}
          style={isFullscreen ? { 
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 9999,
            backgroundColor: '#000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          } : {}}
        >
          <div className={isFullscreen ? 'w-full h-full flex items-center justify-center' : ''}>
            <ModelViewer modelUrl="/tinker.obj" />
          </div>
          {isFullscreen && (
            <button
              onClick={toggleFullscreen}
              className="absolute top-6 right-6 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium backdrop-blur-sm transition-all duration-200 z-50"
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Exit Fullscreen
            </button>
          )}
        </div>
      </section>

      {/* Pricing & Specs Section - Centered Grid */}
      <section className="w-full max-w-4xl mb-16 text-center" data-animate>
        <div className="bg-gradient-to-r from-[#21133b] to-[#3b7977] rounded-2xl p-8 text-white mb-12">
          <h2 className="text-5xl font-bold mb-2">₱799</h2>
          <p className="text-xl opacity-90">One-time payment • No subscription fees</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/50 dark:bg-zinc-800/50 rounded-2xl p-6">
            <h3 className="text-2xl font-bold mb-4">Physical Specifications</h3>
            <ul className="space-y-2 text-left">
              <li className="flex justify-between py-2 border-b border-zinc-200 dark:border-zinc-700">
                <span className="font-medium">Weight:</span>
                <span>100g</span>
              </li>
              <li className="flex justify-between py-2 border-b border-zinc-200 dark:border-zinc-700">
                <span className="font-medium">Dimensions:</span>
                <span>32mm x 20mm</span>
              </li>
              <li className="flex justify-between py-2 border-b border-zinc-200 dark:border-zinc-700">
                <span className="font-medium">Material:</span>
                <span>3D Printed TPU</span>
              </li>
              <li className="flex justify-between py-2 border-b border-zinc-200 dark:border-zinc-700">
                <span className="font-medium">Waterproof:</span>
                <span>IP67 Rated</span>
              </li>
              <li className="flex justify-between py-2">
                <span className="font-medium">Color:</span>
                <span>Gray</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-white/50 dark:bg-zinc-800/50 rounded-2xl p-6">
            <h3 className="text-2xl font-bold mb-4">Power & Battery</h3>
            <ul className="space-y-2 text-left">
              <li className="flex justify-between py-2 border-b border-zinc-200 dark:border-zinc-700">
                <span className="font-medium">Battery Life:</span>
                <span>Up to 2 years</span>
              </li>
              <li className="flex justify-between py-2">
                <span className="font-medium">Battery Type:</span>
                <span>CR2032 (replaceable)</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-white/50 dark:bg-zinc-800/50 rounded-2xl p-6">
            <h3 className="text-2xl font-bold mb-4">Connectivity</h3>
            <ul className="space-y-2 text-left">
              <li className="flex justify-between py-2 border-b border-zinc-200 dark:border-zinc-700">
                <span className="font-medium">Location Tracking:</span>
                <span>GPS-enabled</span>
              </li>
              <li className="flex justify-between py-2">
                <span className="font-medium">Notifications:</span>
                <span>Push + Location Link</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-white/50 dark:bg-zinc-800/50 rounded-2xl p-6">
            <h3 className="text-2xl font-bold mb-4">What's Included</h3>
            <ul className="space-y-1 text-left">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> SafeClick device
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> Keychain ring / Carabiner clip
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> CR2032 battery (pre-installed)
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span> User Manual
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Call To Action - Centered */}
      {/* <section id="cta" className="w-full max-w-3xl mb-16 text-center" data-animate>
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#21133b] to-[#3b7977] bg-clip-text text-transparent">
          Ready to Secure Your World?
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-8">
          Join thousands of satisfied customers who trust SafeClick for their personal safety
        </p>
        <a href="#" className="inline-block rounded-full bg-gradient-to-r from-[#21133b] to-[#3b7977] text-white px-12 py-4 font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200">
          Pre-Order Now
        </a>
      </section> */}

      {/* Feedback Form - Centered */}
      {/* <section className="w-full max-w-2xl mb-16 text-center" data-animate>
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#21133b] to-[#3b7977] bg-clip-text text-transparent">
          Send A Message
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-8">
          Let us know if you have questions about SafeClick, or share your experience with SafeClick
        </p>

        <div className="bg-white/50 dark:bg-zinc-800/50 rounded-2xl p-8">
          <label className="flex items-center justify-center gap-3 mb-6">
            <input
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="h-5 w-5 rounded border-zinc-400 text-[#21133b] focus:ring-[#3b7977]"
            />
            <span className="text-zinc-700 dark:text-zinc-300">Submit anonymously</span>
          </label>

          {!anonymous && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <input
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Your name"
                className="rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm focus:border-[#3b7977] focus:outline-none focus:ring-1 focus:ring-[#3b7977] dark:border-zinc-700 dark:bg-zinc-900"
              />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="Email address"
                className="rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm focus:border-[#3b7977] focus:outline-none focus:ring-1 focus:ring-[#3b7977] dark:border-zinc-700 dark:bg-zinc-900"
              />
            </div>
          )}

          <textarea
            value={form.feedback}
            onChange={(e) => setForm((prev) => ({ ...prev, feedback: e.target.value }))}
            placeholder="Share your thoughts..."
            rows={4}
            className="w-full resize-none rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm focus:border-[#3b7977] focus:outline-none focus:ring-1 focus:ring-[#3b7977] dark:border-zinc-700 dark:bg-zinc-900 mb-4"
          />

          <button
            className="w-full rounded-xl bg-gradient-to-r from-[#21133b] to-[#3b7977] text-white px-6 py-3 font-semibold hover:scale-105 transition-all duration-200"
            onClick={() => {
              alert(`Feedback submitted${anonymous ? " anonymously" : ""}!\n\n${anonymous ? "Thank you for your feedback!" : `Name: ${form.name}\nEmail: ${form.email}\nFeedback: ${form.feedback}`}`);
            }}
          >
            Submit Feedback
          </button>
        </div>
      </section> */}

      {/* Footer - Centered */}
      <footer className="w-full max-w-6xl py-12 border-t border-zinc-200 dark:border-zinc-800 mt-8">
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-wrap justify-center gap-8 text-sm text-zinc-600 dark:text-zinc-400">
            <a href="#" className="hover:text-[#3b7977] transition-colors">Contact Us</a>
            <a href="#" className="hover:text-[#3b7977] transition-colors">FAQs</a>
            <a href="#" className="hover:text-[#3b7977] transition-colors">Shipping</a>
            <a href="#" className="hover:text-[#3b7977] transition-colors">Returns</a>
            <a href="#" className="hover:text-[#3b7977] transition-colors">Privacy Policy</a>
          </div>

          <div className="flex justify-center gap-8">
            <a href="https://www.facebook.com/kaisiomai" className="text-zinc-600 dark:text-zinc-400 hover:text-[#3b7977] transition-colors">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/kayzeeen.jv" className="text-zinc-600 dark:text-zinc-400 hover:text-[#3b7977] transition-colors" target="_blank" rel="noopener noreferrer">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="https://www.tiktok.com/@kaizuuu69" className="text-zinc-600 dark:text-zinc-400 hover:text-[#3b7977] transition-colors">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
              </svg>
            </a>
          </div>

          <p className="text-center text-zinc-500 dark:text-zinc-400 text-sm">
            &copy; {new Date().getFullYear()} SafeClick. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}