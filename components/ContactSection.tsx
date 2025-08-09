
'use client';

export default function ContactSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-block mb-6">
            <span className="bg-gradient-to-r from-gray-400 to-gray-200 text-black px-6 py-2 rounded-full text-sm font-bold tracking-wider shadow-lg">
              GET IN TOUCH
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-black leading-tight">
            Contact Our
            <span className="bg-gradient-to-r from-gray-500 via-gray-300 to-gray-100 bg-clip-text text-transparent"> Experts</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Let our jewelry specialists help you find the perfect piece or answer any questions about our luxury collections
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-10">
            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-r from-gray-400 to-gray-200 text-black rounded-full shadow-lg">
                <i className="ri-map-pin-line text-2xl"></i>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3 text-black">Flagship Store</h3>
                <p className="text-gray-600 text-lg">123 Diamond Avenue</p>
                <p className="text-gray-600 text-lg">Luxury District, New York 10001</p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-r from-gray-400 to-gray-200 text-black rounded-full shadow-lg">
                <i className="ri-phone-line text-2xl"></i>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3 text-black">Phone</h3>
                <p className="text-gray-600 text-lg">+1 (555) 123-4567</p>
                <p className="text-gray-600 text-lg">+1 (555) 987-6543 (VIP Line)</p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-r from-gray-400 to-gray-200 text-black rounded-full shadow-lg">
                <i className="ri-mail-line text-2xl"></i>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3 text-black">Email</h3>
                <p className="text-gray-600 text-lg">info@luxuryjewelry.com</p>
                <p className="text-gray-600 text-lg">concierge@luxuryjewelry.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-r from-gray-400 to-gray-200 text-black rounded-full shadow-lg">
                <i className="ri-time-line text-2xl"></i>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3 text-black">Hours</h3>
                <p className="text-gray-600 text-lg">Monday - Friday: 10:00 AM - 7:00 PM</p>
                <p className="text-gray-600 text-lg">Saturday: 10:00 AM - 6:00 PM</p>
                <p className="text-gray-600 text-lg">Sunday: 12:00 PM - 5:00 PM</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-10 shadow-2xl border border-gray-100">
            <h3 className="text-3xl font-bold mb-8 text-black">Send a Message</h3>
            <form id="contact-form" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    First Name
                  </label>
                  <input 
                    type="text" 
                    name="firstName"
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-300 text-sm"
                    placeholder="Your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    Last Name
                  </label>
                  <input 
                    type="text" 
                    name="lastName"
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-300 text-sm"
                    placeholder="Your last name"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Email Address
                </label>
                <input 
                  type="email" 
                  name="email"
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-300 text-sm"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Phone Number
                </label>
                <input 
                  type="tel" 
                  name="phone"
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-300 text-sm"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Message
                </label>
                <textarea 
                  rows={6}
                  name="message"
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-300 text-sm"
                  placeholder="Tell us how we can help you find the perfect piece..."
                  maxLength={500}
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-gray-400 to-gray-200 text-black py-5 px-8 rounded-xl text-lg font-bold hover:from-gray-300 hover:to-gray-100 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl cursor-pointer whitespace-nowrap"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
