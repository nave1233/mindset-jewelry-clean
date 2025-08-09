
'use client';

import { useState, useEffect } from 'react';

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  const heroImages = [
    {
      url: 'https://readdy.ai/api/search-image?query=Professional%20luxury%20jewelry%20photography%20of%20diamond%20tennis%20bracelet%20on%20elegant%20wrist%20against%20black%20velvet%20background%20with%20silver%20studio%20lighting%2C%20macro%20lens%20capturing%20brilliant%20diamond%20clarity%20and%20white%20gold%20setting%20details%2C%20high-end%20fashion%20jewelry%20photography%20with%20dramatic%20shadows%20and%20sparkle%20effects&width=1920&height=800&seq=hero-tennis-bracelet2&orientation=landscape',
      title: 'Tennis Elegance',
      subtitle: 'Diamond Perfection'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Professional%20jewelry%20photography%20of%20elegant%20silver%20clover%20necklace%20on%20model%20neck%20with%20dramatic%20studio%20lighting%2C%20luxury%20jewelry%20showcasing%20four-leaf%20clover%20pendant%20with%20diamonds%20and%20silver%20chain%20details%2C%20sophisticated%20black%20background%20with%20silver%20accent%20lighting%20creating%20elegant%20atmosphere&width=1920&height=800&seq=hero-clover-necklace1&orientation=landscape',
      title: 'Clover Magic',
      subtitle: 'Silver Dreams'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=High-end%20jewelry%20catalog%20photography%20of%20diamond%20tennis%20bracelet%20displayed%20on%20marble%20surface%20with%20professional%20studio%20lighting%2C%20commercial%20product%20photography%20highlighting%20continuous%20diamond%20setting%20and%20precious%20metal%20craftsmanship%2C%20luxury%20jewelry%20photography%20with%20silver%20reflections&width=1920&height=800&seq=hero-tennis-display2&orientation=landscape',
      title: 'Timeless Luxury',
      subtitle: 'Beyond Compare'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Professional%20fashion%20jewelry%20photography%20of%20silver%20clover%20charm%20necklace%20on%20elegant%20jewelry%20display%20with%20professional%20studio%20lighting%2C%20luxury%20jewelry%20photography%20showcasing%20multiple%20clover%20pendants%20and%20delicate%20silver%20chain%2C%20clean%20white%20background%20with%20silver%20accent%20lighting&width=1920&height=800&seq=hero-clover-display1&orientation=landscape',
      title: 'Lucky Charm',
      subtitle: 'Silver Fortune'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-gray-900/20"></div>

      {heroImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentImage
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-105'
          }`}
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url('${image.url}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      ))}

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white px-6 max-w-5xl">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-wide">
              <span className="bg-gradient-to-r from-gray-300 via-silver-200 to-gray-100 bg-clip-text text-transparent drop-shadow-2xl">
                {heroImages[currentImage].title}
              </span>
            </h1>
            <p className="text-2xl md:text-3xl mb-8 text-gray-200 font-light tracking-wider">
              <span className="bg-gradient-to-r from-gray-300 via-silver-200 to-gray-100 bg-clip-text text-transparent">
                {heroImages[currentImage].subtitle}
              </span>
            </p>
            <p className="text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed opacity-90">
              גלו את הקולקציה הבלעדית שלנו של תכשיטי יוקרה - צמידי ושרשראות טניס מעוצבים בקפידה עם יהלומים מהמעלה הראשונה
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="bg-gradient-to-r from-gray-300 to-gray-100 text-black px-10 py-5 rounded-full text-lg font-bold hover:from-gray-200 hover:to-white transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-gray-500/30 cursor-pointer whitespace-nowrap">
                רכישת הקולקציה
              </button>
              <button className="border-2 border-gray-300 text-gray-300 px-10 py-5 rounded-full text-lg font-bold hover:bg-gray-300 hover:text-black transition-all duration-300 transform hover:scale-105 shadow-xl cursor-pointer whitespace-nowrap">
                הוספה לעגלה
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`w-4 h-4 rounded-full transition-all duration-300 cursor-pointer ${
              index === currentImage
                ? 'bg-gradient-to-r from-gray-300 to-gray-100 shadow-lg shadow-gray-500/50'
                : 'bg-white/30 hover:bg-gray-300/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
