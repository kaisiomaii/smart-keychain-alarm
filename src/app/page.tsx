


"use client";

import Image from "next/image";
import { useState } from "react";
import ModelViewer from "./ModelViewer";
import useScrollAnimation from "./useScrollAnimation";

export default function ProductPage() {
  const [anonymous, setAnonymous] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", feedback: "" });

  useScrollAnimation();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-zinc-100 dark:from-black dark:to-zinc-900 flex flex-col items-left py-12 px-4">
      {/* Hero Section */}
      <section className="w-full max-w-4xl flex flex-col items-center mb-16">
        <Image src="/logo1.png" alt="Product Logo" width={120} height={120} className="mb-6" />
        <h1 className="text-5xl font-extrabold text-zinc-900 dark:text-zinc-100 mb-4 text-left">SafeClick</h1>
        <p className="text-xl text-zinc-700 dark:text-zinc-300 mb-6 text-left max-w-2xl">Your Personal Alarm, Always Ready.</p>
        <p className="text-xl text-zinc-700 dark:text-zinc-300 mb-6 text-left max-w-2xl">A discreet, powerful device to counter threats and alert others instantly..</p>
        <a href="#cta" className="rounded-full bg-blue-600 text-white px-8 py-3 font-semibold text-lg shadow hover:bg-blue-700 hover:scale-105 transition-all duration-200">Get Started</a>
      </section>

      {/* Product Overview */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">Product Overview</h2>
        <p className="text-zinc-700 dark:text-zinc-300">SafeClick is designed for convenience and reliability, combining portability with powerful functionality. Instantly trigger a high-volume alarm to draw attention and signal for help. Its lightweight, durable design makes it ideal for everyday carry.</p>
      </section>

      {/* Problem Statement */}
      {/* <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">Problem Statement</h2>
        <p className="text-zinc-700 dark:text-zinc-300">Personal safety is a growing concern in today’s world. Many people lack quick, effective tools to alert others or deter threats in emergencies. SafeClick addresses this gap with a simple, accessible solution.</p>
        <p className="text-zinc-700 dark:text-zinc-300">Always walking alone at night? SafeClick got you covered.</p>
        <p className="text-zinc-700 dark:text-zinc-300">Living in a high crime-rate area? SafeClick got you covered.</p>
      </section> */}

      {/* Key Features */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">Key Features</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <li className="flex items-start gap-3 hover:scale-105 transition-transform duration-200">
            <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded-full p-2">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M12 2L2 7v6c0 5.25 3.75 10 10 10s10-4.75 10-10V7l-10-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            <span className="text-zinc-800 dark:text-zinc-200">Real-time location tracking</span>
          </li>
          <li className="flex items-start gap-3 hover:scale-105 transition-transform duration-200">
            <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded-full p-2">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/></svg>
            </span>
            <span className="text-zinc-800 dark:text-zinc-200">Easy to carry</span>
          </li>
          <li className="flex items-start gap-3 hover:scale-105 transition-transform duration-200">
            <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded-full p-2">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            <span className="text-zinc-8０ dark:text-zinc-２００">One-click protection</span>
          </li>
          <li className="flex items-start gap-3 hover:scale-105 transition-transform duration-200">
            <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded-full p-2">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            <span className="text-zinc-800 dark:text-zinc-200">Easy setup & customization</span>
          </li>
        </ul>
      </section>

     {/* How It Works */}
<section className="w-full max-w-3xl mb-12 text-left" data-animate>
  <h2 className="text-4xl font-bold mb-8">How It Works</h2>
  
  {/* Steps Container */}
  <div className="grid md:grid-cols-3 gap-6 mb-12">
    {/* Step 1 */}
    <div className="bg-white dark:bg-zinc-800/50 rounded-xl p-6 border border-zinc-200 dark:border-zinc-700">
      <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl mb-4">1</div>
      <h3 className="text-xl font-semibold mb-3">Quick Pairing</h3>
      <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
        Open the SafeClick app and tap <strong className="text-zinc-800 dark:text-zinc-200">Add Device</strong> on your dashboard. 
        Enter your profile details, then scan the <strong className="text-zinc-800 dark:text-zinc-200">QR code</strong> or enter the 
        <strong className="text-zinc-800 dark:text-zinc-200"> Product ID</strong> to pair instantly — no complicated setup required.
      </p>
    </div>
    
    {/* Step 2 */}
    <div className="bg-white dark:bg-zinc-800/50 rounded-xl p-6 border border-zinc-200 dark:border-zinc-700">
      <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl mb-4">2</div>
      <h3 className="text-xl font-semibold mb-3">Connectivity Test</h3>
      <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
        Tap the <strong className="text-zinc-800 dark:text-zinc-200">Test Connection</strong> button to verify pairing. 
        Your device will emit a short vibration, and the app will display a success alert with your 
        <strong className="text-zinc-800 dark:text-zinc-200"> real-time location</strong>. Once confirmed, your SafeClick is ready for use.
      </p>
    </div>
    
    {/* Step 3 */}
    <div className="bg-white dark:bg-zinc-800/50 rounded-xl p-6 border border-zinc-200 dark:border-zinc-700">
      <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl mb-4">3</div>
      <h3 className="text-xl font-semibold mb-3">One-Tap Emergency Response</h3>
      <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-3">
        Press the correct button <strong className="text-zinc-800 dark:text-zinc-200">three times</strong> in quick succession. 
        Your real-time location is instantly shared with the appropriate contacts or emergency services.
      </p>
      <p className="text-xs text-zinc-500 dark:text-zinc-500 italic">
        ⚡ Help arrives fast, exactly when you need it.
      </p>
    </div>
  </div>
  
  {/* Emergency Buttons Section */}
  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
    <h3 className="text-2xl font-bold mb-4 text-center">Four Dedicated Response Buttons</h3>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-white dark:bg-zinc-800 rounded-lg p-4 text-center border border-blue-200 dark:border-blue-800">
        <div className="text-3xl mb-2">🛡️</div>
        <div className="font-semibold text-lg">Family</div>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Alerts family & friends</p>
      </div>
      <div className="bg-white dark:bg-zinc-800 rounded-lg p-4 text-center border border-blue-200 dark:border-blue-800">
        <div className="text-3xl mb-2">👮</div>
        <div className="font-semibold text-lg">Police</div>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Sends location + distress signal</p>
      </div>
      <div className="bg-white dark:bg-zinc-800 rounded-lg p-4 text-center border border-blue-200 dark:border-blue-800">
        <div className="text-3xl mb-2">🚑</div>
        <div className="font-semibold text-lg">Ambulance</div>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Triggers medical response</p>
      </div>
      <div className="bg-white dark:bg-zinc-800 rounded-lg p-4 text-center border border-blue-200 dark:border-blue-800">
        <div className="text-3xl mb-2">🚒</div>
        <div className="font-semibold text-lg">Firetruck</div>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Activates fire alert</p>
      </div>
    </div>
    <div className="text-center">
      <div className="inline-block  text-white px-6 py-2 rounded-full text-sm font-semibold">
        How to activate: Press the correct button 3 times quickly
      </div>
    </div>
    <div className="text-center">
      <div className="inline-block  text-white px-6 py-2 rounded-full text-sm font-semibold">
        How to Cancel: Hold the recently clicked button for 3 seconds
      </div>
    </div>
  </div>
</section>

      {/* Product Gallery */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">Product Gallery</h2>
        <div className="flex flex-wrap gap-6 justify-center">
          <ModelViewer modelUrl="/tinker1.obj" />
        </div>
      </section>



      {/* Benefits */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">For Only ₱799</h2>
        <ul className="list-disc list-inside text-zinc-700 dark:text-zinc-300 space-y-2">
          <li>Peace of mind for users and loved ones</li>
          <li>No Subscription fees</li>
          <li>Ultra lightweight</li>
          <li>Quick response in emergencies</li>
          <li>One button Activation</li>
          <li>Long-lasting Battery</li>
          <li>Lightweight and portable</li>
          <li>Simple to use for all ages</li>
        </ul>
      </section>

      {/* Target Users */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">Physical Specifications</h2>
        <ul className="list-disc list-inside text-zinc-700 dark:text-zinc-300 space-y-2">
          <li>Weight: 100g</li>
          <li>3D Printed Casing (Thermoplastic Polyurethane)</li>
          <li>Dimensions: 32mm x 20mm</li>
          <li>Battery Life: Up to 2 years</li>
          <li>Waterproof Rating: IP67</li>
          <li>Color: Gray</li>
          <li>Attachment Method: Keychain loop / Carabiner clip / Bag strap mount</li>
        </ul>
      </section>

      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">Power & Battery Specifications</h2>
        <ul className="list-disc list-inside text-zinc-700 dark:text-zinc-300 space-y-2">
          <li>Battery Life: Up to 2 years</li>
          <li>Battery Type:	CR2032 lithium coin cell (replaceable)</li>
        </ul>
      </section>

      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">Connectivity</h2>
        <ul className="list-disc list-inside text-zinc-700 dark:text-zinc-300 space-y-2">
          <li>Location Tracking:	GPS-enabled when paired with smartphone</li>
          <li>Notification Type:	Push notification with real-time location link</li>
        </ul>
      </section>

      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">What's Included in the Box</h2>
        <ul className="list-disc list-inside text-zinc-700 dark:text-zinc-300 space-y-2">
          <li>1 x SafeClick device</li>
          <li>1 x Keychain ring / Carabiner clip</li>
          <li>1 x CR2032 battery (pre-installed)</li>
          <li>1 x User Manual</li>
        </ul>
      </section>

      {/* About the Project */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">About the Project</h2>
        <p className="text-zinc-700 dark:text-zinc-300">This project was created as a demonstration of a modern, informative product webpage using Next.js and Tailwind CSS. Imagine the peace of mind knowing you're always one step ahead in protecting what matters most. All content and images are placeholders and can be customized to fit your needs.</p>
      </section>

      {/* Call To Action */}
      <section id="cta" className="w-full max-w-3xl mb-12 flex flex-col items-center" data-animate>
        <h2 className="text-4xl font-bold mb-2">Ready to Secure Your World?</h2>
        <a href="#" className="rounded-full bg-blue-600 text-white px-8 py-3 font-semibold text-lg shadow hover:bg-blue-700 hover:scale-105 transition-all duration-200">Pre-Order Now</a>
      </section>

      {/* Feedback / Contact Form */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-4">Leave a Feedback</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-6">Let us know how we can improve or share your experience with SafeClick. You can stay anonymous if you wish.</p>

        <div className="flex flex-col gap-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="h-4 w-4 rounded border-zinc-400 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-zinc-700 dark:text-zinc-300">Submit anonymously</span>
          </label>

          {!anonymous && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col text-zinc-700 dark:text-zinc-300">
                Name
                <input
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter name"
                  className="mt-2 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>
              <label className="flex flex-col text-zinc-700 dark:text-zinc-300">
                Email
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="mt-2 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>
              <label className="flex flex-col text-zinc-700 dark:text-zinc-300">
                Contact Number
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="(123) 456-7890"
                  className="mt-2 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>
            </div>
          )}

          <label className="flex flex-col text-zinc-700 dark:text-zinc-300">
            Feedback
            <textarea
              value={form.feedback}
              onChange={(e) => setForm((prev) => ({ ...prev, feedback: e.target.value }))}
              placeholder="Share your thoughts..."
              rows={4}
              className="mt-2 resize-none rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </label>

          <button
            type="button"
            className="w-full rounded-full bg-blue-600 text-white px-6 py-3 font-semibold text-lg shadow hover:bg-blue-700 hover:scale-105 transition-all duration-200"
            onClick={() => {
              // Placeholder: send the form data or show a message
              alert(`Feedback submitted${anonymous ? " anonymously" : ""}!\n\nName: ${anonymous ? "(anonymous)" : form.name}\nEmail: ${anonymous ? "(anonymous)" : form.email}\nContact: ${anonymous ? "(anonymous)" : form.phone}\nFeedback: ${form.feedback}`);
            }}
          >
            Submit Feedback
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full max-w-4xl py-12 border-t border-zinc-200 dark:border-zinc-800 mt-9">
        <div className="flex flex-col items-center gap-8">
          {/* Footer Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-zinc-600 dark:text-zinc-400">
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Contact Us</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">FAQs</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Shipping</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Returns</a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" className="text-green-600">
                <path d="M12 2L2 7v6c0 5.25 3.75 10 10 10s10-4.75 10-10V7l-10-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Secure Checkout
            </div>
            <div className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" className="text-blue-600">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Money-Back Guarantee
            </div>
            <div className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" className="text-purple-600">
                <path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              24/7 Support
            </div>
          </div>

          {/* Socials */}
          <div className="flex justify-center gap-6">
            <a href="https://www.facebook.com/kaisiomai" className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" aria-label="Facebook">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/kayzeeen.jv" className="text-zinc-600 dark:text-zinc-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors" aria-label="Instagram">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="https://www.tiktok.com/@kaizuuu69" className="text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors" aria-label="TikTok">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
              </svg>
            </a>
          </div>

          {/* Copyright */}
          <p className="text-center text-zinc-500 dark:text-zinc-400">
            &copy; {new Date().getFullYear()} SafeClick. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
