


"use client";
import Image from "next/image";
import useScrollAnimation from "./useScrollAnimation";

export default function ProductPage() {
  useScrollAnimation();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-zinc-100 dark:from-black dark:to-zinc-900 flex flex-col items-left py-12 px-4">
      {/* Hero Section */}
      <section className="w-full max-w-4xl flex flex-col items-left mb-16">
        <Image src="/globe.svg" alt="Product Logo" width={120} height={120} className="mb-6" />
        <h1 className="text-5xl font-extrabold text-zinc-900 dark:text-zinc-100 mb-4 text-left">SafeClick</h1>
        <p className="text-xl text-zinc-700 dark:text-zinc-300 mb-6 text-left max-w-2xl">Your portable, reliable, and powerful personal safety device.</p>
        {/* <a href="#cta" className="rounded-full bg-blue-600 text-white px-8 py-3 font-semibold text-lg shadow hover:bg-blue-700 transition-colors">Get Started</a> */}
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
      </section>

      {/* Key Features */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">Key Features</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <li className="flex items-start gap-3"><span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded-full p-2"><svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M12 2L2 7v6c0 5.25 3.75 10 10 10s10-4.75 10-10V7l-10-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span className="text-zinc-800 dark:text-zinc-200">Real-time location tracking</span></li>
          <li className="flex items-start gap-3"><span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded-full p-2"><svg width="24" height="24" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/></svg></span><span className="text-zinc-800 dark:text-zinc-200">Easy to carry</span></li>
          <li className="flex items-start gap-3"><span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded-full p-2"><svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span className="text-zinc-8０ dark:text-zinc-２００">One-click protection</span></li>
          <li className="flex items-start gap-3"><span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded-full p-2"><svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span className="text-zinc-800 dark:text-zinc-200">Easy setup & customization</span></li>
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
          <Image src="/file.svg" alt="Product Example 1" width={180} height={120} className="rounded-lg shadow" />
          <Image src="/window.svg" alt="Product Example 2" width={180} height={120} className="rounded-lg shadow" />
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
        <h2 className="text-4xl font-bold mb-2">Target Users</h2>
        <ul className="list-disc list-inside text-zinc-700 dark:text-zinc-300 space-y-2">
          <li>Students</li>
          <li>Commuters</li>
          <li>Travelers</li>
          <li>Night shift workers</li>
        </ul>
      </section>

      {/* About the Project */}
      <section className="w-full max-w-3xl mb-12 text-left" data-animate>
        <h2 className="text-4xl font-bold mb-2">About the Project</h2>
        <p className="text-zinc-700 dark:text-zinc-300">This project was created as a demonstration of a modern, informative product webpage using Next.js and Tailwind CSS. All content and images are placeholders and can be customized to fit your needs.</p>
      </section>

      {/* Call To Action */}
      <section id="cta" className="w-full max-w-3xl mb-12 flex flex-col items-center" data-animate>
        <h2 className="text-4xl font-bold mb-2">Ready to Secure Your World?</h2>
        <a href="#" className="rounded-full bg-blue-600 text-white px-8 py-3 font-semibold text-lg shadow hover:bg-blue-700 transition-colors">Buy Now</a>
      </section>

      {/* Footer */}
      <footer className="w-full max-w-3xl text-center text-zinc-500 dark:text-zinc-400 py-8 border-t border-zinc-200 dark:border-zinc-800 mt-9">
        &copy; {new Date().getFullYear()} SafeClick. All rights reserved.
      </footer>
    </div>
  );
}
