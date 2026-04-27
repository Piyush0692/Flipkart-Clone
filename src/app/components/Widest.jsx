export default function WidestCollection() {
  const products = [
    {
      id: 1,
      title: "Top Rated",
      offer: "Under ₹249",
      image:
        "./mens_shoes.webp",
    },
    {
      id: 2,
      title: "Grab Or Gone",
      offer: "Top Rated",
      image:
        "./slipper.webp",
    },
    {
      id: 3,
      title: "Top Collection",
      offer: "Up to 90% Off",
      image:
        "./milton.webp",
    },
    {
      id: 4,
      title: "Best Picks",
      offer: "Special offer",
      image:
        "./remote-control-car.webp",
    },
  ];

  return (
    <div className="w-full bg-[#ffffff] p-4">
      <div className="bg-[#D7F2E8] rounded-2xl p-4 mx-auto max-w-7xl px-4">
        
        {/* Heading */}
        <h2 className="text-4xl font-bold text-black mb-4">
          Widest collection
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-2xl p-3">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-[#f8f8f8] rounded-xl p-3 hover:shadow-md transition"
            >
              {/* Image */}
              <div className="h-56 flex items-center justify-center bg-white rounded-lg overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain hover:scale-105 transition duration-300"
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