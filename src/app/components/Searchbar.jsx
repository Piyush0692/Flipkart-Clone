const Searchbar = () => {
  return (
    <div className="w-full">
      <div className="flex w-full items-center gap-2 rounded-md bg-slate-100 px-3 py-2 ring-1 ring-transparent focus-within:bg-white focus-within:ring-blue-500/30">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-5 w-5 text-slate-500"
        >
          <path
            fill="currentColor"
            d="M10 4a6 6 0 1 0 3.72 10.72l3.78 3.78a1 1 0 0 0 1.42-1.42l-3.78-3.78A6 6 0 0 0 10 4Zm-4 6a4 4 0 1 1 8 0a4 4 0 0 1-8 0Z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search for Products, Brands and More"
          className="w-full bg-transparent text-[15px] text-slate-900 placeholder:text-slate-500 outline-none"
        />
      </div>
    </div>
  );
};

export default Searchbar;

