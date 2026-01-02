"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen font-sans">
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-full"></div>
          <span className="text-xl font-bold tracking-tight">PrimetymeAI</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <Link href="#" className="hover:text-white transition-colors">Features</Link>
          <Link href="#" className="hover:text-white transition-colors">Resources</Link>
          <Link href="#" className="hover:text-white transition-colors">Pricing</Link>
        </div>
        <div>
          <Link href="/vvvebjs/editor.html" className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors">
            Launch Editor
          </Link>
        </div>
      </nav>

      <main className="container mx-auto px-8 pt-20 pb-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
            Build the Future <br /> of Web Design.
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            PrimetymeAI empowers teams to effortlessly build powerful internal apps, automate workflows, and turn signals into revenue using Next-Gen AI tools.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/vvvebjs/editor.html" className="bg-white text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
              Start Building Now
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </Link>
            <Link href="#" className="border border-white/20 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-colors">
              View Documentation
            </Link>
          </div>
        </div>

        <div className="mt-32 relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-25"></div>
          <div className="relative bg-neutral-900 rounded-lg border border-white/10 overflow-hidden aspect-video shadow-2xl flex items-center justify-center">
             <div className="text-center">
                <p className="text-gray-500 mb-4">Interactive Editor Preview</p>
                <img src="https://framerusercontent.com/images/FmbN2kiSEQVhvPsaJjnUarjJ20.png" alt="Dashboard Preview" className="max-w-full h-auto opacity-50 hover:opacity-80 transition-opacity duration-500" />
             </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10 py-12 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} PrimetymeAI. All rights reserved.</p>
      </footer>
    </div>
  );
}
