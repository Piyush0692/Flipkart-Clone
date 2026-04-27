export default function BestDealsFurniture() {
  const products = [
    {
      id: 1,
      title: "Kitchen Trolleys",
      offer: "Min. 50% Off",
      image: "./kitchen-trolley.webp",
    },
    {
      id: 2,
      title: "Collapsible Wardrobes",
      offer: "Min. 50% Off",
      image: "./Wardrobes.webp",
    },
    {
      id: 3,
      title: "Shoe Rack",
      offer: "Min. 50% Off",
      image: "./shoe-rack.webp",
    },
    {
      id: 4,
      title: "Wardrobes & More",
      offer: "Min. 50% Off",
      image: "./wardrobe&more.webp",
    },
  ];

  return (
    <div className="w-full bg-[#ffffff] py-5 px-4">
      <div className="bg-[#d9e8f5] rounded-2xl p-4  mx-auto max-w-7xl px-4">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-3xl font-bold text-black">
            Best Deals on Furniture
          </h2>

          <button className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-xl">
            →
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-2xl p-3">
          {products.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              
              {/* Image Box */}
              <div className="bg-[#f8f8f8] rounded-xl overflow-hidden h-60 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* Text */}
              <div className="mt-3">
                <h3 className="text-2xl font-medium text-black">
                  {item.title}
                </h3>
                <p className="text-2xl font-bold text-black">
                  {item.offer}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}