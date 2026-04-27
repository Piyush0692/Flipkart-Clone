export default function FlipkartIcons() {
  const items = [
    {
      id: 1,
      title: "For GenZ",
      image: "./genZ.webp",
    },
    {
      id: 2,
      title: "Flipkart Pay",
      image: "./p.webp",
    },
    {
      id: 3,
      title: "Originals",
      image: "./Originals.webp",
    },
    {
      id: 4,
      title: "Gift Cards",
      image: "./GiftCards.webp",
    },
    {
      id: 5,
      title: "BLACK",
      image: "./Black.webp",
    },
    {
      id: 6,
      title: "SuperCoin",
      image: "./Super.webp",
    },
    {
      id: 7,
      title: "Next-Gen",
      image: "./Next.webp",
    },
  ];

  return (
    <div className="w-full bg-[#ffffff] py-4 px-4">
      <div className="flex items-center justify-between gap-6 overflow-x-auto scrollbar-hide max-w-[50%] ml-50">

        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center min-w-22.5 cursor-pointer group"
          >
            {/* Icon Box */}
            <div className="w-20 h-20 flex items-center justify-center overflow-hidden group-hover:scale-105 transition duration-300">
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-16 object-contain"
              />
            </div>

            {/* Text */}
            <p className="mt-2 text-xl font-medium text-black text-center leading-tight">
              {item.title}
            </p>
          </div>
        ))}

      </div>
    </div>
  );
}