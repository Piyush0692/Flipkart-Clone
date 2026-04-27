export default function BestValueDealsFashion() {
  const products = [
    {
      id: 1,
      title: "Men’s Casual Shoes",
      offer: "Min. 70% Off",
      image: "./shoe.webp",
    },
    {
      id: 2,
      title: "Men’s Slippers & Flip Flops",
      offer: "Min. 70% Off",
      image: "./flip-flop.webp",
    },
    {
      id: 3,
      title: "Laptop Bags",
      offer: "Min. 70% Off",
      image: "./bag.webp",
    },
    {
      id: 4,
      title: "Suitcases",
      offer: "Min. 70% Off",
      image: "./suitcase.webp",
    },
  ];

  return (
    <div className="w-full bg-[#ffffff] py-5 px-4">
      <div className="bg-[#dce9f5] rounded-2xl p-4 max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-3xl font-bold text-black">
            Best Value Deals on Fashion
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
              <div className="bg-[#f8f8f8] rounded-xl overflow-hidden h-80 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* Text */}
              <div className="mt-3">
                <h3 className="text-2xl font-medium text-black leading-tight">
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