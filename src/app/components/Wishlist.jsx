export default function BestGadgetsSection() {
  const products = [
    {
      id: 1,
      title: "True Wireless",
      offer: "Min. 50% Off",
      image:
        "./earbuds.webp",
    },
    {
      id: 2,
      title: "Trimmers",
      offer: "Min. 50% Off",
      image:
        "./trimmer.webp",
    },
    {
      id: 3,
      title: "Smart Watches",
      offer: "Min. 40% Off",
      image:
        "./smartwatch.webp",
    },
    {
      id: 4,
      title: "Neckband",
      offer: "Min. 50% Off",
      image:
        "./neckband.webp",
    },
  ];

  return (
    <div className="w-full bg-[#FFFFFF] p-4">
      <div className="bg-[#e7e1ff] rounded-2xl p-4 mx-auto max-w-7xl px-4">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-4 ">
          <h2 className="text-3xl font-bold text-black">
            Best Gadgets & Appliances
          </h2>

          <button className="bg-black text-white w-12 h-12 rounded-full flex items-center justify-center text-xl">
            →
          </button>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-2xl p-3">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-[#f7f7f7] rounded-xl p-3 hover:shadow-md transition"
            >
              <div className="flex items-center justify-center h-56 overflow-hidden rounded-lg bg-white">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full object-contain hover:scale-105 transition duration-300"
                />
              </div>

              <div className="mt-3">
                <h3 className="text-xl font-medium text-black">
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