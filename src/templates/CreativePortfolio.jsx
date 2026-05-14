import React from 'react';

export default function CreativePortfolio({ data }) {
  return (
    <div className="font-sans text-white bg-neutral-950 min-h-screen">
      {/* Navbar */}
      <nav className="py-6 px-8 md:px-16 flex justify-between items-center">
        <div className="font-bold text-2xl tracking-tighter uppercase">Agency</div>
        <button className="text-neutral-300 hover:text-white font-medium underline underline-offset-4 decoration-2" style={{ textDecorationColor: data.primaryColor }}>
          Contact Us
        </button>
      </nav>

      {/* Hero */}
      <header className="py-32 px-8 md:px-16 max-w-5xl">
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[1.1]">
          {data.heroTitle}
        </h1>
        <p className="text-2xl text-neutral-400 mb-12 max-w-2xl border-l-4 pl-6" style={{ borderColor: data.primaryColor }}>
          {data.heroSubtitle}
        </p>
        <button 
          style={{ backgroundColor: data.primaryColor, color: '#000' }} 
          className="text-lg px-8 py-4 font-black uppercase tracking-widest hover:scale-105 transition-transform"
        >
          {data.buttonText}
        </button>
      </header>

      {/* Services Grid */}
      <section className="py-24 px-8 md:px-16 bg-neutral-900 border-t border-neutral-800">
        <h2 className="text-4xl font-bold mb-16 uppercase tracking-tight">Our Expertise</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Service 1 */}
          <div className="bg-neutral-950 p-10 border border-neutral-800 hover:border-neutral-700 transition">
            <div className="text-4xl mb-6" style={{ color: data.primaryColor }}>01.</div>
            <h3 className="text-2xl font-bold mb-4">{data.feature1Title}</h3>
            <p className="text-neutral-400">{data.feature1Desc}</p>
          </div>
          {/* Service 2 */}
          <div className="bg-neutral-950 p-10 border border-neutral-800 hover:border-neutral-700 transition">
            <div className="text-4xl mb-6" style={{ color: data.primaryColor }}>02.</div>
            <h3 className="text-2xl font-bold mb-4">{data.feature2Title}</h3>
            <p className="text-neutral-400">{data.feature2Desc}</p>
          </div>
          {/* Service 3 */}
          <div className="bg-neutral-950 p-10 border border-neutral-800 hover:border-neutral-700 transition">
            <div className="text-4xl mb-6" style={{ color: data.primaryColor }}>03.</div>
            <h3 className="text-2xl font-bold mb-4">{data.feature3Title}</h3>
            <p className="text-neutral-400">{data.feature3Desc}</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-950 text-neutral-500 py-12 px-8 md:px-16 flex justify-between items-center border-t border-neutral-900">
        <p>{data.footerText}</p>
        <div className="text-2xl font-black" style={{ color: data.primaryColor }}>•</div>
      </footer>
    </div>
  );
}
