export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">BodyTrace</span>
        <a href="#tool" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Use Free Tool</a>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop scale weight staying static despite clothes fitting better</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Fitness enthusiasts and weight-loss community members (25-45) tracking body recomposition with irregular fat distribution patterns who visual proof of progress during plateau phases</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Fitness enthusiasts and weight-loss community members (25-45) tracking body recomposition with irregular fat distribution patterns</p>
        <a href="#tool" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Try It Free</a>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Scale weight staying static despite clothes fitting better</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Secure photo upload with EXIF date extraction and automatic timeline alignment to measurement entries</h3><p className="text-slate-400 text-sm">Streamline your workflow with secure photo upload with exif date extraction and automatic timeline alignment to measurement entries.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Time-series circumference tracking (waist, hips, thighs, arms, chest) with data validation for realistic ranges</h3><p className="text-slate-400 text-sm">Streamline your workflow with time-series circumference tracking (waist, hips, thighs, arms, chest) with data validation for realistic ranges.</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Body-part-specific trend visualization with non-linear progress detection and moving averages</h3><p className="text-slate-400 text-sm">Streamline your workflow with body-part-specific trend visualization with non-linear progress detection and moving averages.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">BodyTrace</h2><p className="text-slate-300 mb-6">Visual body measurement tracker that correlates progress photos with circumference trends to reveal non-linear fat loss </p></div></section>
    </main>
  );
}
