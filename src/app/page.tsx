


"use client";
import Image from "next/image";
import { useState } from "react";
import useScrollAnimation from "./useScrollAnimation";

export default function ProductPage() {
  const [anonymous, setAnonymous] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", feedback: "" });

  useScrollAnimation();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-zinc-100 dark:from-black dark:to-zinc-900 flex flex-col items-left py-12 px-4">
      {/* Hero Section */}
      <section className="w-full max-w-4xl flex flex-col items-center mb-16">
        <Image src="/globe.svg" alt="Product Logo" width={120} height={120} className="mb-6" />
        <h1 className="text-5xl font-extrabold text-zinc-900 dark:text-zinc-100 mb-4 text-left">SafeClick</h1>
        <p className="text-xl text-zinc-700 dark:text-zinc-300 mb-6 text-left max-w-2xl">Your Personal Alarm, Always Ready.</p>
        <p className="text-xl text-zinc-700 dark:text-zinc-300 mb-6 text-left max-w-2xl">A discreet, powerful device to deter threats and alert others instantly..</p>
        <a href="#cta" className="rounded-full bg-blue-600 text-white px-8 py-3 font-semibold text-lg shadow hover:bg-blue-700 hover:scale-105 transition-all duration-200">Get Started</a>
      </section>

      {/* Product Overview */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">Product Overview</h2>
        <p className="text-zinc-700 dark:text-zinc-300">SafeClick is designed for convenience and reliability, combining portability with powerful functionality. Instantly trigger a high-volume alarm to draw attention and signal for help. Its lightweight, durable design makes it ideal for everyday carry.</p>
      </section>

      {/* Problem Statement */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">Problem Statement</h2>
        <p className="text-zinc-700 dark:text-zinc-300">Personal safety is a growing concern in today’s world. Many people lack quick, effective tools to alert others or deter threats in emergencies. SafeClick addresses this gap with a simple, accessible solution.</p>
        <p className="text-zinc-700 dark:text-zinc-300">Always walking alone at night? SafeClick got you covered.</p>
        <p className="text-zinc-700 dark:text-zinc-300">Living in a high crime-rate area? SafeClick got you covered.</p>
      </section>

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
        <h2 className="text-4xl font-bold mb-2">How It Works</h2>
        <ol className="list-decimal list-inside text-zinc-700 dark:text-zinc-300 space-y-2">
          <li>Attach SafeClick to your bag, keys, or belt.</li>
          <li>In an emergency, press the button to activate the alarm.</li>
          <li>The device emits a loud sound and can send your location (if enabled).</li>
          <li>Deactivate by pressing and holding the button for 3 seconds.</li>
        </ol>
      </section>

      {/* Product Gallery */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">Product Gallery</h2>
        <div className="flex flex-wrap gap-4 justify-center">
          <div className="w-48 h-32 bg-gray-200 dark:bg-gray-700 rounded-lg shadow flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
            <div className="text-center text-gray-500 dark:text-gray-400">
              <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="mx-auto mb-2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                <circle cx="9" cy="9" r="2" stroke="currentColor" strokeWidth="2"/>
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <p className="text-sm">Product Image Coming Soon</p>
            </div>
          </div>
          <div className="w-48 h-32 bg-gray-200 dark:bg-gray-700 rounded-lg shadow flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
            <div className="text-center text-gray-500 dark:text-gray-400">
              <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="mx-auto mb-2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                <circle cx="9" cy="9" r="2" stroke="currentColor" strokeWidth="2"/>
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <p className="text-sm">Product Image Coming Soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">Benefits</h2>
        <ul className="list-disc list-inside text-zinc-700 dark:text-zinc-300 space-y-2">
          <li>Peace of mind for users and loved ones</li>
          <li>Quick response in emergencies</li>
          <li>Lightweight and portable</li>
          <li>Simple to use for all ages</li>
        </ul>
      </section>

      {/* Target Users */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">Product Specifications</h2>
        <ul className="list-disc list-inside text-zinc-700 dark:text-zinc-300 space-y-2">
          <li>Weight: 100g</li>
          <li>Dimensions: 50mm x 30mm x 10mm</li>
          <li>Battery Life: Up to 2 years</li>
          <li>Waterproof Rating: IP67</li>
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

          {/* Copyright */}
          <p className="text-center text-zinc-500 dark:text-zinc-400">
            &copy; {new Date().getFullYear()} SafeClick. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
