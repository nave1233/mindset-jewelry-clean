/* ProductHighlights.tsx */
'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Head from 'next/head';

const isMobile = () => typeof window !== 'undefined' && window.innerWidth < 768;

const products = [
  {
    id: 1,
    name: 'צמיד טניס יהלומים קלאסי',
    description: 'צמיד טניס מעודן עם יהלומים רצופים בזהב לבן 18K - סמל האלגנטיות הנצחית',
    image: 'https://readdy.ai/api/search-image?query=Professional%20luxury%20jewelry%20photography%20of%20classic%20diamond%20tennis%20bracelet%20on%20white%20marble%20surface%20with%20silver%20studio%20lighting%2C%20macro%20lens%20capturing%20brilliant%20diamond%20clarity%20and%20white%20gold%20setting%20details%2C%20commercial%20grade%20jewelry%20catalog%20photography%20with%20elegant%20sparkle%20effects&width=600&height=400&seq=tennis-bracelet-classic2&orientation=landscape',
    price: '₪145,500',
    originalPrice: '₪165,000',
    badge: 'רב מכר'
  },
  {
    id: 2,
    name: 'שרשרת תלתן כסף מעודנת',
    description: 'שרשרת תלתן אלגנטית מכסף 925 עם תליון תלתן משובץ זירקונים מבריקים',
    image: 'https://readdy.ai/api/search-image?query=Professional%20jewelry%20photography%20of%20delicate%20silver%20clover%20necklace%20on%20white%20marble%20background%20with%20elegant%20studio%20lighting%2C%20commercial%20product%20photography%20showcasing%20four-leaf%20clover%20pendant%20with%20sparkling%20zircon%20stones%20and%20fine%20silver%20chain%20details&width=600&height=400&seq=silver-clover-necklace1&orientation=landscape',
    price: '₪2,850',
    originalPrice: '₪3,200',
    badge: 'מזל טוב'
  },
  {
    id: 3,
    name: 'צמיד טניס זהב צהוב',
    description: 'צמיד טניס בזהב צהוב 18K עם יהלומים מעוגלים בחיתוך מושלם',
    image: 'https://readdy.ai/api/search-image?query=Professional%20jewelry%20studio%20photography%20of%20yellow%20gold%20diamond%20tennis%20bracelet%20on%20pristine%20white%20background%20with%20elegant%20silver%20lighting%2C%20commercial%20grade%20product%20photography%20highlighting%20gold%20metal%20finish%20and%20diamond%20brilliance&width=600&height=400&seq=tennis-bracelet-gold2&orientation=landscape',
    price: '₪198,800',
    originalPrice: '₪225,500',
    badge: 'חדש'
  }
];

export default function ProductHighlights() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setMobile(isMobile());
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (mobile) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % products.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [mobile]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % products.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + products.length) % products.length);

  return (
    <>
      <Head>
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@4.0.0/fonts/remixicon.css"
          rel="stylesheet"
        />
      </Head>

      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 animate-fade-in">
          <div className="text-center mb-12">
            <span className="bg-gradient-to-r from-gray-400 to-gray-200 text-black px-4 py-2 rounded-full text-sm font-bold animate-fade-in-up">
              מוצרים מובחרים
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mt-4 text-black animate-fade-in-up">
              יצירות <span className="bg-gradient-to-r from-gray-500 via-gray-300 to-gray-100 bg-clip-text text-transparent">מובחרות</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mt-4 animate-fade-in-up">
              גלו את המוצרים הנחשקים ביותר שלנו, כל אחד מעוצב בקפידה כדי לשדר יוקרה ואלגנטיות
            </p>
          </div>

          {mobile ? (
            <div className="relative overflow-hidden animate-fade-in">
              <div className="flex items-center justify-between mb-6">
                <button onClick={prevSlide} className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
                  <ChevronRight className="w-6 h-6" />
                </button>
                <button onClick={nextSlide} className="bg-white p-2 rounded-full shadow hover:bg-gray-100">
                  <ChevronLeft className="w-6 h-6" />
                </button>
              </div>

              <div className="w-full">
                <ProductCard product={products[currentSlide]} />
              </div>

              <div className="flex justify-center mt-6 space-x-2">
                {products.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlide(i)}
                    className={`w-3 h-3 rounded-full ${i === currentSlide ? 'bg-black' : 'bg-gray-300'}`}
                  ></button>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-gray-300 to-gray-100 text-black px-10 py-4 rounded-full text-lg font-bold hover:from-gray-200 hover:to-white transition-all duration-300 animate-fade-in-up">
              קנה את כל המוצרים
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function ProductCard({ product }: { product: any }) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-200 transition-all hover:-translate-y-1 animate-fade-in-up">
      <div className="relative">
        <img src={product.image} alt={product.name} className="w-full h-80 object-cover object-center transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute top-3 left-3 bg-gradient-to-r from-gray-400 to-gray-200 text-black px-4 py-1 text-xs font-bold rounded-full shadow">
          {product.badge}
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-black line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-700 mb-4">{product.description}</p>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xl font-bold bg-gradient-to-r from-gray-600 to-gray-400 bg-clip-text text-transparent">{product.price}</span>
          <span className="text-sm line-through text-gray-500">{product.originalPrice}</span>
        </div>
        <div className="flex space-x-2">
          <button className="flex-1 bg-gray-100 text-black py-2 px-4 rounded-full hover:bg-white transition-all font-bold text-sm">
            הוסף לעגלה
          </button>
          <button className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-300">
            <i className="ri-heart-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
