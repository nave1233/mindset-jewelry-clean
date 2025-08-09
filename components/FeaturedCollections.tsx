
'use client';

export default function FeaturedCollections() {
  const collections = [
    {
      id: 1,
      name: 'קולקצית צמידי טניס יהלומים',
      description: 'צמידי טניס מעודנים עם יהלומים רצופים בזהב לבן ופלטינה - סמל האלגנטיות הנצחית',
      image: 'https://readdy.ai/api/search-image?query=Professional%20luxury%20jewelry%20photography%20of%20diamond%20tennis%20bracelet%20on%20pristine%20white%20marble%20surface%20with%20silver%20studio%20lighting%2C%20macro%20lens%20capturing%20diamond%20clarity%20and%20white%20gold%20setting%20details%2C%20commercial%20grade%20jewelry%20catalog%20photography%20with%20elegant%20shadows%20and%20sparkle%20effects&width=500&height=600&seq=tennis-bracelet-collection2&orientation=portrait',
      price: '₪95,000 - ₪285,000',
      badge: 'הקולקציה החתומה'
    },
    {
      id: 2,
      name: 'קולקצית תלתן כסף מבריקה',
      description: 'שרשראות תלתן מכסף סטרלינג עם תליונים מעוצבים המשלבים מזל וסגנון במראה אלגנטי',
      image: 'https://readdy.ai/api/search-image?query=Professional%20jewelry%20collection%20photography%20of%20multiple%20silver%20clover%20necklaces%20arranged%20on%20white%20marble%20surface%20with%20elegant%20studio%20lighting%2C%20commercial%20product%20photography%20showcasing%20various%20four-leaf%20clover%20pendant%20designs%20and%20sterling%20silver%20chains&width=500&height=600&seq=clover-collection-silver1&orientation=portrait',
      price: '₪2,500 - ₪12,000',
      badge: 'מזל וסגנון'
    },
    {
      id: 3,
      name: 'סטים מתואמים יוקרתיים',
      description: 'סטים מושלמים של צמידים ושרשראות טניס המעוצבים להתאמה מושלמת ויוקרה מרבית',
      image: 'https://readdy.ai/api/search-image?query=Professional%20jewelry%20studio%20photography%20of%20matching%20diamond%20tennis%20bracelet%20and%20necklace%20set%20on%20clean%20white%20background%20with%20elegant%20silver%20lighting%2C%20commercial%20grade%20product%20photography%20highlighting%20silver%20and%20platinum%20metal%20details%20and%20diamond%20brilliance&width=500&height=600&seq=tennis-set-collection2&orientation=portrait',
      price: '₪185,000 - ₪685,000',
      badge: 'מהדורה מוגבלת'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="bg-gradient-to-r from-gray-400 to-gray-200 text-black px-6 py-2 rounded-full text-sm font-bold tracking-wider shadow-lg">
              הקולקציות המובחרות
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-black leading-tight">
            יוקרה
            <span className="bg-gradient-to-r from-gray-500 via-gray-300 to-gray-100 bg-clip-text text-transparent"> מנצנצת</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            גלו את הקולקציה הבלעדית שלנו של תכשיטים מעוצבים בעבודת יד, כל חלק מעוצב ללכוד את המהות של אלגנטיות נצחית ותחכום מודרני
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {collections.map((collection, index) => (
            <div 
              key={collection.id} 
              className="group relative bg-white rounded-2xl overflow-hidden shadow-2xl hover:shadow-gray-500/20 transition-all duration-500 transform hover:-translate-y-2 border border-gray-200"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="absolute top-4 right-4 z-10">
                <span className="bg-gradient-to-r from-gray-400 to-gray-200 text-black px-4 py-2 rounded-full text-xs font-bold shadow-lg">
                  {collection.badge}
                </span>
              </div>
              
              <div className="relative overflow-hidden">
                <img 
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-96 object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-black group-hover:text-gray-800 transition-colors">
                  {collection.name}
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {collection.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold bg-gradient-to-r from-gray-600 to-gray-400 bg-clip-text text-transparent">
                    {collection.price}
                  </span>
                  <div className="flex space-x-3">
                    <button className="bg-gradient-to-r from-gray-300 to-gray-100 text-black px-6 py-3 rounded-full hover:from-gray-200 hover:to-white transition-all duration-300 transform hover:scale-105 cursor-pointer whitespace-nowrap font-bold text-sm shadow-lg">
                      הוסף לעגלה
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-gray-300/30 rounded-2xl transition-all duration-300"></div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-black via-gray-800 to-black text-white px-12 py-5 rounded-full text-lg font-bold hover:from-gray-800 hover:to-black transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-gray-500/20 cursor-pointer whitespace-nowrap border border-gray-500/30">
            רכש עכשיו - צפה בכל הקולקציות
          </button>
        </div>
      </div>
    </section>
  );
}
