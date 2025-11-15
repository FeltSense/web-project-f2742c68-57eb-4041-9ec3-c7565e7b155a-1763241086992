import Image from 'next/image';

export default function Services() {
  return (
    <section className="relative bg-[#FDFCFB] py-24 md:py-32 overflow-hidden">
  {/* Elegant background accent */}
  <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#F8F6F4] to-transparent opacity-60" />
  
  <div className="container mx-auto px-4 relative z-10">
    {/* Section Header */}
    <div className="max-w-3xl mx-auto text-center mb-20">
      <div className="inline-block mb-4">
        <span className="text-xs tracking-[0.3em] uppercase text-[#8B7355] font-light">Our Services</span>
      </div>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#1A1A1A] mb-6 tracking-tight">
        Curated for <span className="italic font-serif">You</span>
      </h2>
      <p className="text-lg text-[#6B6B6B] font-light leading-relaxed max-w-2xl mx-auto">
        Discover personalized fashion experiences designed to elevate your style journey
      </p>
    </div>

    {/* Services Grid - Asymmetric Layout */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 max-w-7xl mx-auto">
      
      {/* Service 1 - Large Featured */}
      <div className="lg:col-span-7 group">
        <div className="relative overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all duration-700">
          <div className="relative h-[400px] md:h-[500px] overflow-hidden">
            <Image 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=800&fit=crop" 
              width={1200} 
              height={800} 
              alt="Designer collections display with elegant clothing"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Floating label */}
            <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm px-4 py-2 shadow-lg">
              <span className="text-xs tracking-widest uppercase text-[#8B7355]">Featured</span>
            </div>
          </div>
          
          <div className="p-8 md:p-10">
            <h3 className="text-2xl md:text-3xl font-light text-[#1A1A1A] mb-4 tracking-tight">
              Hand-Selected Designer Collections
            </h3>
            <p className="text-[#6B6B6B] leading-relaxed mb-6 font-light">
              Discover exclusive pieces from both emerging talents and established fashion houses. Each item is carefully curated to bring you the perfect blend of contemporary trends and timeless elegance.
            </p>
            <ul className="space-y-2 mb-8">
              <li className="flex items-start text-sm text-[#6B6B6B]">
                <span className="inline-block w-1 h-1 bg-[#8B7355] rounded-full mt-2 mr-3 flex-shrink-0" />
                <span>Emerging and established designer brands</span>
              </li>
              <li className="flex items-start text-sm text-[#6B6B6B]">
                <span className="inline-block w-1 h-1 bg-[#8B7355] rounded-full mt-2 mr-3 flex-shrink-0" />
                <span>Limited edition and exclusive pieces</span>
              </li>
              <li className="flex items-start text-sm text-[#6B6B6B]">
                <span className="inline-block w-1 h-1 bg-[#8B7355] rounded-full mt-2 mr-3 flex-shrink-0" />
                <span>Updated seasonally with fresh selections</span>
              </li>
            </ul>
            <button className="group/btn inline-flex items-center text-sm tracking-widest uppercase text-[#1A1A1A] hover:text-[#8B7355] transition-colors duration-300">
              Explore Collections
              <svg className="w-4 h-4 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Service 2 - Stacked */}
      <div className="lg:col-span-5 group">
        <div className="relative overflow-hidden bg-[#F8F6F4] hover:bg-white shadow-sm hover:shadow-2xl transition-all duration-700 h-full">
          <div className="relative h-[280px] overflow-hidden">
            <Image 
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=600&fit=crop" 
              width={800} 
              height={600} 
              alt="Personal stylist consulting with client"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/50 to-transparent" />
          </div>
          
          <div className="p-8">
            <h3 className="text-2xl font-light text-[#1A1A1A] mb-3 tracking-tight">
              Personalized Styling Consultations
            </h3>
            <p className="text-[#6B6B6B] leading-relaxed mb-6 font-light text-sm">
              Work one-on-one with our expert stylists to discover your unique aesthetic and build a wardrobe that reflects your lifestyle and aspirations.
            </p>
            <div className="flex items-center justify-between pt-4 border-t border-[#E8E6E3]">
              <span className="text-xs tracking-widest uppercase text-[#8B7355]">From $150</span>
              <button className="text-sm text-[#1A1A1A] hover:text-[#8B7355] transition-colors duration-300 underline underline-offset-4">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Service 3 - Wide */}
      <div className="lg:col-span-5 group">
        <div className="relative overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all duration-700 h-full">
          <div className="relative h-[280px] overflow-hidden">
            <Image 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=600&fit=crop" 
              width={800} 
              height={600} 
              alt="Styled outfit lookbook display"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/50 to-transparent" />
          </div>
          
          <div className="p-8">
            <h3 className="text-2xl font-light text-[#1A1A1A] mb-3 tracking-tight">
              Exclusive Lookbooks
            </h3>
            <p className="text-[#6B6B6B] leading-relaxed mb-6 font-light text-sm">
              Get inspired with our seasonally curated lookbooks featuring complete outfits and styling tips for every occasion in your calendar.
            </p>
            <div className="flex flex-wrap gap-2 pt-4 border-t border-[#E8E6E3]">
              <span className="px-3 py-1 bg-[#F8F6F4] text-xs text-[#6B6B6B] tracking-wide">Seasonal</span>
              <span className="px-3 py-1 bg-[#F8F6F4] text-xs text-[#6B6B6B] tracking-wide">Occasion</span>
              <span className="px-3 py-1 bg-[#F8F6F4] text-xs text-[#6B6B6B] tracking-wide">Trending</span>
            </div>
          </div>
        </div>
      </div>

      {/* Service 4 - Wide */}
      <div className="lg:col-span-7 group">
        <div className="relative overflow-hidden bg-[#1A1A1A] text-white shadow-sm hover:shadow-2xl transition-all duration-700 h-full">
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10">
            <Image 
              src="https://images.unsplash.com/photo-1558769132-cb1aea1c03e7?w=800&h=600&fit=crop" 
              width={800} 
              height={600} 
              alt="Fashion measuring and fitting"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="relative z-10 p-8 md:p-10 flex flex-col justify-center h-full min-h-[320px]">
            <h3 className="text-2xl md:text-3xl font-light mb-4 tracking-tight">
              Expert Size & Fit Guidance
            </h3>
            <p className="text-white/80 leading-relaxed mb-8 font-light max-w-xl">
              Never worry about sizing again. Our comprehensive size guides and expert recommendations ensure every piece fits perfectly, backed by detailed measurements and fit consultations.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl">
              <div>
                <div className="text-3xl font-light mb-1">24/7</div>
                <div className="text-xs text-white/60 tracking-wide uppercase">Size Support</div>
              </div>
              <div>
                <div className="text-3xl font-light mb-1">500+</div>
                <div className="text-xs text-white/60 tracking-wide uppercase">Brands Covered</div>
              </div>
              <div>
                <div className="text-3xl font-light mb-1">98%</div>
                <div className="text-xs text-white/60 tracking-wide uppercase">Fit Success</div>
              </div>
              <div>
                <div className="text-3xl font-light mb-1">Free</div>
                <div className="text-xs text-white/60 tracking-wide uppercase">Consultations</div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

    {/* Bottom CTA */}
    <div className="max-w-4xl mx-auto mt-20 text-center">
      <div className="bg-gradient-to-r from-[#F8F6F4] via-white to-[#F8F6F4] p-12 md:p-16">
        <h3 className="text-2xl md:text-3xl font-light text-[#1A1A1A] mb-4 tracking-tight">
          Ready to Transform Your Wardrobe?
        </h3>
        <p className="text-[#6B6B6B] mb-8 font-light">
          Book a complimentary style consultation and discover your signature look
        </p>
        <button className="bg-[#1A1A1A] text-white px-10 py-4 text-sm tracking-widest uppercase hover:bg-[#8B7355] transition-all duration-300 shadow-lg hover:shadow-xl">
          Schedule Consultation
        </button>
      </div>
    </div>
  </div>
</section>
  );
}