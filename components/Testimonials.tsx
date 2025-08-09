
'use client';

import { useState } from 'react';

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Williams',
      text: 'The four-leaf clover necklace I purchased is absolutely stunning! The craftsmanship is impeccable and I receive compliments everywhere I go. This piece has become my signature accessory.',
      rating: 5,
      image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20portrait%20of%20sophisticated%20middle-aged%20woman%20with%20elegant%20styling%20and%20genuine%20warm%20smile%2C%20studio%20lighting%20with%20clean%20neutral%20background%2C%20high-quality%20business%20portrait%20photography%20style%20with%20natural%20expression&width=120&height=120&seq=testimonial-woman-pro1&orientation=squarish',
      location: 'New York'
    },
    {
      id: 2,
      name: 'Michael Thompson',
      text: 'I bought an engagement ring from this collection and the experience was flawless. The attention to detail and customer service exceeded all expectations. My fiancée absolutely loves the clover design.',
      rating: 5,
      image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20portrait%20of%20confident%20middle-aged%20businessman%20in%20elegant%20suit%20with%20warm%20genuine%20smile%2C%20studio%20lighting%20with%20clean%20neutral%20background%2C%20high-quality%20corporate%20portrait%20photography%20with%20natural%20expression&width=120&height=120&seq=testimonial-man-pro1&orientation=squarish',
      location: 'Los Angeles'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      text: 'The tennis bracelet collection is simply divine! Each piece is a work of art that transforms any outfit into something extraordinary. The quality and elegance are beyond compare.',
      rating: 5,
      image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20portrait%20of%20elegant%20young%20woman%20with%20sophisticated%20styling%20and%20beautiful%20smile%2C%20studio%20lighting%20with%20clean%20neutral%20background%2C%20high-quality%20portrait%20photography%20with%20natural%20professional%20expression&width=120&height=120&seq=testimonial-woman-pro2&orientation=squarish',
      location: 'Miami'
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-block mb-6">
            <span className="bg-gradient-to-r from-gray-300 to-gray-100 text-black px-6 py-2 rounded-full text-sm font-bold tracking-wider shadow-lg">
              CLIENT TESTIMONIALS
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            What Our Clients
            <span className="bg-gradient-to-r from-gray-300 via-gray-100 to-white bg-clip-text text-transparent"> Say</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Discover the experiences of our valued clients who have found their perfect piece of luxury jewelry
          </p>
        </div>

        <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-12 md:p-16 shadow-2xl">
          <div className="flex items-center justify-center mb-8">
            <div className="flex space-x-1">
              {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <i key={i} className="ri-star-fill text-gray-300 text-2xl w-8 h-8 flex items-center justify-center"></i>
              ))}
            </div>
          </div>

          <blockquote className="text-xl md:text-2xl text-center mb-10 leading-relaxed text-gray-100 font-light italic">
            "{testimonials[currentTestimonial].text}"
          </blockquote>

          <div className="flex items-center justify-center space-x-6">
            <img 
              src={testimonials[currentTestimonial].image}
              alt={testimonials[currentTestimonial].name}
              className="w-20 h-20 rounded-full object-cover object-top border-4 border-gray-300"
            />
            <div className="text-left">
              <div className="font-bold text-xl text-gray-300">
                {testimonials[currentTestimonial].name}
              </div>
              <div className="text-sm text-gray-400">{testimonials[currentTestimonial].location}</div>
              <div className="text-xs text-gray-500 mt-1">Verified Customer</div>
            </div>
          </div>

          <div className="flex justify-center items-center mt-12 space-x-6">
            <button 
              onClick={prevTestimonial}
              className="w-14 h-14 flex items-center justify-center bg-gradient-to-r from-gray-300 to-gray-100 text-black rounded-full hover:from-gray-200 hover:to-white transition-all duration-300 transform hover:scale-110 shadow-lg cursor-pointer"
            >
              <i className="ri-arrow-left-line text-xl"></i>
            </button>
            
            <div className="flex space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-4 h-4 rounded-full transition-all duration-300 cursor-pointer ${
                    index === currentTestimonial ? 'bg-gray-300 shadow-lg' : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>

            <button 
              onClick={nextTestimonial}
              className="w-14 h-14 flex items-center justify-center bg-gradient-to-r from-gray-300 to-gray-100 text-black rounded-full hover:from-gray-200 hover:to-white transition-all duration-300 transform hover:scale-110 shadow-lg cursor-pointer"
            >
              <i className="ri-arrow-right-line text-xl"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
