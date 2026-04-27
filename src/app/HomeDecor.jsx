export default function HomeDecorFurnishing() {
  const products = [
    {
      id: 1,
      title: "Wall Clocks",
      offer: "Min. 50% Off",
      image: "./wallClock.webp",
    },
    {
      id: 2,
      title: "Mosquito Nets",
      offer: "Min. 50% Off",
      image: "./MosquitoNet.webp",
    },
    {
      id: 3,
      title: "Key Holders",
      offer: "Popular",
      image: "./KeyHolder.webp",
    },
    {
      id: 4,
      title: "Torches",
      offer: "Bestsellers",
      image: "./Torch.webp",
    },
  ];

  return (
    <div className="w-full bg-[#ffffff] py-5 px-4">
      <div className="bg-[#e6e0ff] rounded-2xl p-4 max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-3xl font-bold text-black">
            Home Decor & Furnishing
          </h2>

          <button className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-xl">
            →
          </button>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-2xl p-3">
          {products.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              
              {/* Image */}
              <div className="bg-[#f8f8f8] rounded-xl overflow-hidden h-80 flex items-center justify-center">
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