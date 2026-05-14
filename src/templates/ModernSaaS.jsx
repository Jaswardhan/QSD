import React from 'react';

export default function ModernSaaS({ data }) {
  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="font-bold text-xl tracking-tight" style={{ color: data.primaryColor }}>YourLogo</div>
        <button style={{ backgroundColor: data.primaryColor }} className="text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:opacity-90 transition">
          Login
        </button>
      </nav>

      {/* Hero */}
      <header className="py-24 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
          {data.heroTitle}
        </h1>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
          {data.heroSubtitle}
        </p>
        <button style={{ backgroundColor: data.primaryColor }} className="text-white text-lg px-8 py-4 rounded-xl font-bold shadow-lg hover:opacity-90 transition transform hover:-translate-y-1">
          {data.buttonText}
        </button>
      </header>

      {/* Features */}
      <section className="bg-white py-20 px-6 border-t border-slate-200">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Feature 1 */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white text-2xl" style={{ backgroundColor: data.primaryColor }}>⚡</div>
            <h3 className="text-xl font-bold mb-3">{data.feature1Title}</h3>
            <p className="text-slate-600 leading-relaxed">{data.feature1Desc}</p>
          </div>
          {/* Feature 2 */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white text-2xl" style={{ backgroundColor: data.primaryColor }}>🔒</div>
            <h3 className="text-xl font-bold mb-3">{data.feature2Title}</h3>
            <p className="text-slate-600 leading-relaxed">{data.feature2Desc}</p>
          </div>
          {/* Feature 3 */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white text-2xl" style={{ backgroundColor: data.primaryColor }}>🔗</div>
            <h3 className="text-xl font-bold mb-3">{data.feature3Title}</h3>
            <p className="text-slate-600 leading-relaxed">{data.feature3Desc}</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 text-center border-t border-slate-800">
        <p>{data.footerText}</p>
      </footer>
    </div>
  );
}
