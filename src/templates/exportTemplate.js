// This function takes a template ID and the edited data object 
// and returns a full HTML string complete with Tailwind CSS via CDN.

export function generateHtmlForTemplate(templateId, data) {
  if (templateId === 'modern-saas') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Modern SaaS</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800;900&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', sans-serif; }
  </style>
</head>
<body class="text-slate-800 bg-slate-50 min-h-screen">
  <!-- Navbar -->
  <nav class="bg-white border-b border-slate-200 py-4 px-6 md:px-12 flex justify-between items-center">
    <div class="font-bold text-xl tracking-tight" style="color: ${data.primaryColor};">YourLogo</div>
    <button style="background-color: ${data.primaryColor};" class="text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:opacity-90 transition">
      Login
    </button>
  </nav>

  <!-- Hero -->
  <header class="py-24 px-6 text-center max-w-4xl mx-auto">
    <h1 class="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
      ${data.heroTitle}
    </h1>
    <p class="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
      ${data.heroSubtitle}
    </p>
    <button style="background-color: ${data.primaryColor};" class="text-white text-lg px-8 py-4 rounded-xl font-bold shadow-lg hover:opacity-90 transition transform hover:-translate-y-1">
      ${data.buttonText}
    </button>
  </header>

  <!-- Features -->
  <section class="bg-white py-20 px-6 border-t border-slate-200">
    <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
      <div class="text-center">
        <div class="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white text-2xl" style="background-color: ${data.primaryColor};">⚡</div>
        <h3 class="text-xl font-bold mb-3">${data.feature1Title}</h3>
        <p class="text-slate-600 leading-relaxed">${data.feature1Desc}</p>
      </div>
      <div class="text-center">
        <div class="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white text-2xl" style="background-color: ${data.primaryColor};">🔒</div>
        <h3 class="text-xl font-bold mb-3">${data.feature2Title}</h3>
        <p class="text-slate-600 leading-relaxed">${data.feature2Desc}</p>
      </div>
      <div class="text-center">
        <div class="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white text-2xl" style="background-color: ${data.primaryColor};">🔗</div>
        <h3 class="text-xl font-bold mb-3">${data.feature3Title}</h3>
        <p class="text-slate-600 leading-relaxed">${data.feature3Desc}</p>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-slate-900 text-slate-400 py-12 text-center border-t border-slate-800">
    <p>${data.footerText}</p>
  </footer>
</body>
</html>`;
  }

  if (templateId === 'creative-portfolio') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Creative Portfolio</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="font-sans text-white bg-neutral-950 min-h-screen">
  <!-- Navbar -->
  <nav class="py-6 px-8 md:px-16 flex justify-between items-center">
    <div class="font-bold text-2xl tracking-tighter uppercase">Agency</div>
    <button class="text-neutral-300 hover:text-white font-medium underline underline-offset-4 decoration-2" style="text-decoration-color: ${data.primaryColor};">
      Contact Us
    </button>
  </nav>

  <!-- Hero -->
  <header class="py-32 px-8 md:px-16 max-w-5xl">
    <h1 class="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[1.1]">
      ${data.heroTitle}
    </h1>
    <p class="text-2xl text-neutral-400 mb-12 max-w-2xl border-l-4 pl-6" style="border-color: ${data.primaryColor};">
      ${data.heroSubtitle}
    </p>
    <button style="background-color: ${data.primaryColor}; color: #000;" class="text-lg px-8 py-4 font-black uppercase tracking-widest hover:scale-105 transition-transform">
      ${data.buttonText}
    </button>
  </header>

  <!-- Services -->
  <section class="py-24 px-8 md:px-16 bg-neutral-900 border-t border-neutral-800">
    <h2 class="text-4xl font-bold mb-16 uppercase tracking-tight">Our Expertise</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div class="bg-neutral-950 p-10 border border-neutral-800">
        <div class="text-4xl mb-6" style="color: ${data.primaryColor};">01.</div>
        <h3 class="text-2xl font-bold mb-4">${data.feature1Title}</h3>
        <p class="text-neutral-400">${data.feature1Desc}</p>
      </div>
      <div class="bg-neutral-950 p-10 border border-neutral-800">
        <div class="text-4xl mb-6" style="color: ${data.primaryColor};">02.</div>
        <h3 class="text-2xl font-bold mb-4">${data.feature2Title}</h3>
        <p class="text-neutral-400">${data.feature2Desc}</p>
      </div>
      <div class="bg-neutral-950 p-10 border border-neutral-800">
        <div class="text-4xl mb-6" style="color: ${data.primaryColor};">03.</div>
        <h3 class="text-2xl font-bold mb-4">${data.feature3Title}</h3>
        <p class="text-neutral-400">${data.feature3Desc}</p>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-neutral-950 text-neutral-500 py-12 px-8 md:px-16 flex justify-between items-center border-t border-neutral-900">
    <p>${data.footerText}</p>
    <div class="text-2xl font-black" style="color: ${data.primaryColor};">•</div>
  </footer>
</body>
</html>`;
  }

  return '<h1>Template not found</h1>';
}
