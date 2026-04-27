export default function BrandsInSpotlight() {
  const brands = [
    {
      id: 1,
      image: "./tiger.webp",
    },
    {
      id: 2,
      image: "./Hrithik.webp",
    },
    {
      id: 3,
      image: "./Adidas.webp",
    },
    {
      id: 4,
      image: "./Black-Perfume.webp",
    },
    {
      id: 5,
      image: "./Everyuth.webp",
      highlight: true,
    },
    {
      id: 6,
      image: "./Colgate.webp",
    },
  ];

  return (
    <div className="w-full bg-[#ffffff] py-6">
  {/* Main Section Width 60% */}
  <div className="w-[72%] mx-auto">

    {/* Heading */}
    <h2 className="text-2xl font-bold text-black mb-2">
      Brands in Spotlight
    </h2>

    {/* 3 Cards Per Row */}
    <div className="grid grid-cols-3 gap-4 w-[60%]">
      {brands.map((item) => (
        <div key={item.id} className="group cursor-pointer">

          {/* Card */}
          <div className="rounded-xl overflow-hidden bg-white shadow-sm">
            <img
              src={item.image}
              alt={item.subtitle}
              className="w-full h-80 object-cover group-hover:scale-105 transition duration-300"
            />
          </div>

          {/* Text */}
          <div className="text-center mt-2">
            <h3
              className={`text-lg font-bold ${
                item.highlight
              }`}
            >
              {item.title}
            </h3>

            <p className="text-base text-gray-700 mt-1">
              {item.subtitle}
            </p>
          </div>

        </div>
      ))}
    </div>

  </div>
</div>
  );
}