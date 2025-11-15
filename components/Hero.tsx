import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-neutral-50 overflow-hidden">
  {/* Background Image with Overlay */}
  <div className="absolute inset-0 z-0">
    <Image 
      src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070"
      fill
      alt="Elegant fashion boutique showcase"
      className="object-cover object-center"
      priority
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
  </div>

  {/* Content Container */}
  <div className="relative z-10 min-h-screen flex items-center">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Left Column - Hero Content */}
        <div className="text-white space-y-6 sm:space-y-8">
          {/* Season Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
            <span className="text-xs sm:text-sm font-light tracking-[0.2em] uppercase">Spring 2024 Collection</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-light tracking-tight leading-[1.1]">
              Curated
              <span className="block font-serif italic text-amber-300 mt-2">Elegance</span>
            </h1>
            <div className="w-16 h-[1px] bg-gradient-to-r from-amber-300 to-transparent"></div>
          </div>

          {/* Subheadline */}
          <p className="text-base sm:text-lg lg:text-xl text-neutral-200 font-light leading-relaxed max-w-lg">
            Hand-selected designer pieces that define your unique style. Discover exclusive collections from emerging and established fashion houses.
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-3 pt-2">
            <div className="px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-xs sm:text-sm text-neutral-200">
              Personal Styling
            </div>
            <div className="px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-xs sm:text-sm text-neutral-200">
              Designer Collections
            </div>
            <div className="px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-xs sm:text-sm text-neutral-200">
              Curated Lookbooks
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => e.preventDefault()}
              className="group px-8 py-4 bg-white text-neutral-900 font-medium rounded-none hover:bg-amber-300 transition-all duration-300 text-sm sm:text-base tracking-wide uppercase relative overflow-hidden"
            >
              <span className="relative z-10">Explore Collection</span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-200 to-amber-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
            
            <button 
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => e.preventDefault()}
              className="group px-8 py-4 bg-transparent text-white font-medium border-2 border-white/30 hover:border-white rounded-none transition-all duration-300 text-sm sm:text-base tracking-wide uppercase hover:bg-white/5"
            >
              Book Consultation
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center gap-8 pt-6 border-t border-white/10">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-light text-amber-300">500+</div>
              <div className="text-xs text-neutral-300 mt-1">Designer Pieces</div>
            </div>
            <div className="w-[1px] h-12 bg-white/10"></div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-light text-amber-300">50+</div>
              <div className="text-xs text-neutral-300 mt-1">Luxury Brands</div>
            </div>
            <div className="w-[1px] h-12 bg-white/10"></div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-light text-amber-300">1:1</div>
              <div className="text-xs text-neutral-300 mt-1">Style Sessions</div>
            </div>
          </div>
        </div>

        {/* Right Column - Featured Product Cards */}
        <div className="hidden lg:block relative">
          <div className="space-y-6">
            {/* Top Card */}
            <div className="group ml-auto w-72 bg-white/95 backdrop-blur-md p-6 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative h-80 mb-4 overflow-hidden bg-neutral-100">
                <Image 
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=720"
                  fill
                  alt="Featured designer handbag"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 px-3 py-1 bg-amber-400 text-neutral-900 text-xs font-medium tracking-wider">
                  NEW IN
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-xs text-neutral-500 tracking-widest uppercase">Designer Collection</p>
                <h3 className="text-lg font-light text-neutral-900">Italian Leather Handbag</h3>
                <p className="text-sm text-neutral-600">Timeless elegance meets modern craftsmanship</p>
              </div>
            </div>

            {/* Bottom Card - Offset */}
            <div className="group w-64 bg-white/95 backdrop-blur-md p-6 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative h-72 mb-4 overflow-hidden bg-neutral-100">
                <Image 
                  src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=720"
                  fill
                  alt="Luxury fashion accessories"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="space-y-2">
                <p className="text-xs text-neutral-500 tracking-widest uppercase">Spring Essentials</p>
                <h3 className="text-lg font-light text-neutral-900">Statement Accessories</h3>
                <p className="text-sm text-neutral-600">Elevate every outfit with signature pieces</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Scroll Indicator */}
  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden sm:block">
    <div className="flex flex-col items-center gap-2 text-white/70">
      <span className="text-xs tracking-widest uppercase">Scroll</span>
      <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent animate-pulse"></div>
    </div>
  </div>

  {/* Decorative Elements */}
  <div className="absolute top-20 right-20 w-64 h-64 bg-amber-300/5 rounded-full blur-3xl pointer-events-none hidden xl:block"></div>
  <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none hidden xl:block"></div>
</section>
  );
}