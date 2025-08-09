'use client';

export default function AboutSection() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* טקסטים */}
          <div className="order-2 lg:order-1">
            <div className="inline-block mb-4 sm:mb-6">
              <span className="bg-gradient-to-r from-gray-400 to-gray-200 text-black px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold tracking-wider shadow-lg">
                OUR STORY
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 text-black leading-tight text-center lg:text-left">
              Crafting Dreams Into
              <span className="bg-gradient-to-r from-gray-500 via-gray-300 to-gray-100 bg-clip-text text-transparent"> Reality</span>
            </h2>

            <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                For over three decades, we have been at the forefront of luxury jewelry craftsmanship, creating pieces that transcend time and trends. Each jewel in our collection is a testament to our unwavering commitment to excellence and artistry.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Our signature four-leaf clover collection symbolizes luck, love, and eternal beauty - values we embed into every piece we create. From the first sketch to the final polish, our master craftsmen ensure that each creation meets the highest standards of luxury and elegance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-6 sm:pt-8">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-500 to-gray-300 bg-clip-text text-transparent mb-1">30+</div>
                  <div className="text-xs sm:text-sm text-gray-600 font-medium">Years of Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-500 to-gray-300 bg-clip-text text-transparent mb-1">50K+</div>
                  <div className="text-xs sm:text-sm text-gray-600 font-medium">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-500 to-gray-300 bg-clip-text text-transparent mb-1">1000+</div>
                  <div className="text-xs sm:text-sm text-gray-600 font-medium">Unique Designs</div>
                </div>
              </div>
            </div>

            <div className="mt-8 sm:mt-10 flex justify-center lg:justify-start">
              <button className="bg-gradient-to-r from-black to-gray-800 text-white px-6 sm:px-10 py-4 sm:py-5 rounded-full text-sm sm:text-lg font-bold hover:from-gray-800 hover:to-black transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap">
                Discover Our Heritage
              </button>
            </div>
          </div>

          {/* תמונה */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20jewelry%20workshop%20photography%20of%20master%20craftsman%20working%20on%20luxury%20four-leaf%20clover%20diamond%20jewelry%2C%20detailed%20close-up%20of%20skilled%20hands%20using%20precision%20tools%20on%20intricate%20clover%20motifs%2C%20studio%20lighting%20highlighting%20craftsmanship%20and%20attention%20to%20detail%20in%20realistic%20workshop%20environment&width=700&height=800&seq=craftsman-clover-pro1&orientation=portrait"
                alt="Master jewelry craftsman"
                className="w-full rounded-2xl shadow-2xl object-cover object-top"
              />
              <div className="absolute -bottom-6 sm:-bottom-8 -left-4 sm:-left-8 bg-gradient-to-r from-gray-400 to-gray-200 text-black px-6 py-4 sm:p-8 rounded-2xl shadow-xl text-center">
                <div className="text-xl sm:text-2xl font-bold">Handcrafted</div>
                <div className="text-xs sm:text-sm font-medium">Perfection</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
