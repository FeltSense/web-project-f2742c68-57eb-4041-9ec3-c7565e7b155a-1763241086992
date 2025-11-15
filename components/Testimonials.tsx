import Image from 'next/image';

export default function Testimonials() {
  return (
    <section className="relative bg-[#fdfbf7] py-24 md:py-32 overflow-hidden">
  {/* Elegant background pattern */}
  <div className="absolute inset-0 opacity-[0.015]">
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-black rounded-full blur-3xl"></div>
    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-black rounded-full blur-3xl"></div>
  </div>

  <div className="relative max-w-7xl mx-auto px-6 md:px-8">
    {/* Section header */}
    <div className="text-center mb-20 md:mb-24">
      <div className="inline-block mb-6">
        <div className="flex items-center gap-3">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-stone-400"></div>
          <span className="text-xs tracking-[0.3em] uppercase text-stone-500 font-light">Client Stories</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-stone-400"></div>
        </div>
      </div>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-stone-900 tracking-tight mb-4">
        Styled with Confidence
      </h2>
      <p className="text-stone-600 text-lg md:text-xl font-light max-w-2xl mx-auto">
        Real women sharing their journey to discovering their signature style
      </p>
    </div>

    {/* Testimonials grid */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">
      {/* Testimonial 1 */}
      <div className="group relative bg-white p-8 md:p-10 rounded-sm shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-stone-200 via-stone-400 to-stone-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="flex items-start gap-6 mb-6">
          <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-stone-100 group-hover:ring-stone-300 transition-all duration-300">
            <Image 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" 
              width={64} 
              height={64} 
              alt="Sarah Mitchell"
              className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <div>
            <h3 className="text-lg font-medium text-stone-900 mb-1">Sarah Mitchell</h3>
            <p className="text-sm text-stone-500 font-light">Creative Director, Tech Startup</p>
          </div>
        </div>

        <div className="mb-6">
          <svg className="w-8 h-8 text-stone-300 mb-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
        </div>

        <p className="text-stone-700 leading-relaxed mb-6 font-light text-base">
          The personal styling consultation transformed my entire wardrobe. I went from owning 47 pieces I never wore to a curated collection of 22 versatile items that I rotate daily. The silk midi dress and tailored blazer combo has become my signature look at investor meetings.
        </p>

        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          ))}
        </div>
      </div>

      {/* Testimonial 2 - Featured */}
      <div className="group relative bg-stone-900 p-8 md:p-10 rounded-sm shadow-xl lg:-mt-6 lg:mb-6 border border-stone-800">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400"></div>
        
        <div className="flex items-start gap-6 mb-6">
          <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-amber-400/30">
            <Image 
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop" 
              width={64} 
              height={64} 
              alt="Elena Rodriguez"
              className="object-cover w-full h-full"
            />
          </div>
          <div>
            <h3 className="text-lg font-medium text-white mb-1">Elena Rodriguez</h3>
            <p className="text-sm text-stone-400 font-light">Fashion Blogger & Influencer</p>
          </div>
        </div>

        <div className="mb-6">
          <svg className="w-8 h-8 text-stone-700 mb-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
        </div>

        <p className="text-stone-300 leading-relaxed mb-6 font-light text-base">
          I discovered the cashmere blend sweater collection last fall and bought it in three colors. My Instagram engagement jumped 34% when I featured them in my autumn capsule wardrobe series. The quality is exceptional—they still look brand new after 6 months of weekly wear. My followers constantly ask where I shop.
        </p>

        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          ))}
        </div>

        {/* Featured badge */}
        <div className="absolute -top-3 right-8">
          <span className="bg-amber-400 text-stone-900 text-xs font-medium px-4 py-1 rounded-full tracking-wide">
            FEATURED
          </span>
        </div>
      </div>

      {/* Testimonial 3 */}
      <div className="group relative bg-white p-8 md:p-10 rounded-sm shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-stone-200 via-stone-400 to-stone-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="flex items-start gap-6 mb-6">
          <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-stone-100 group-hover:ring-stone-300 transition-all duration-300">
            <Image 
              src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop" 
              width={64} 
              height={64} 
              alt="Maya Thompson"
              className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <div>
            <h3 className="text-lg font-medium text-stone-900 mb-1">Maya Thompson</h3>
            <p className="text-sm text-stone-500 font-light">Corporate Lawyer</p>
          </div>
        </div>

        <div className="mb-6">
          <svg className="w-8 h-8 text-stone-300 mb-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
        </div>

        <p className="text-stone-700 leading-relaxed mb-6 font-light text-base">
          After my first styling session, I reduced my morning routine from 45 minutes to 15 minutes. The structured handbag collection and the Italian leather pumps are worth every penny—I&apos;ve worn them to court 3 times a week for 8 months. The compliments from partners have been incredible.
        </p>

        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          ))}
        </div>
      </div>
    </div>

    {/* Bottom stats */}
    <div className="mt-20 md:mt-24 pt-12 border-t border-stone-200">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-light text-stone-900 mb-2">2,847</div>
          <div className="text-sm text-stone-500 font-light tracking-wide">Happy Clients</div>
        </div>
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-light text-stone-900 mb-2">4.9/5</div>
          <div className="text-sm text-stone-500 font-light tracking-wide">Average Rating</div>
        </div>
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-light text-stone-900 mb-2">96%</div>
          <div className="text-sm text-stone-500 font-light tracking-wide">Return Rate</div>
        </div>
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-light text-stone-900 mb-2">1,523</div>
          <div className="text-sm text-stone-500 font-light tracking-wide">5-Star Reviews</div>
        </div>
      </div>
    </div>
  </div>
</section>
  );
}