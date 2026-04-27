export default function PopularPicks() {
  const products = [
    {
      id: 1,
      image: "./spray.webp",
    },
    {
      id: 2,
      image: "./best-deals.webp",
    },
    {
      id: 3,
      image: "./buy-1.webp",
    },
    {
      id: 4,
      image: "./grab1.webp",
    },
  ];

  return (
    <div className="w-full bg-[#ffffff] py-5 px-4">
      <div className="bg-[#d8eee6] rounded-2xl p-4 mx-auto max-w-7xl px-4">
        
        {/* Heading */}
        <h2 className="text-3xl font-bold text-black mb-4">
          Popular picks
        </h2>

        {/* Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-2xl p-3">
          {products.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              
              {/* Image Box */}
              <div className="bg-[#f8f8f8] rounded-xl overflow-hidden h-90 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

             

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}