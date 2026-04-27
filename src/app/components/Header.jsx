"use client";

import { useMemo, useState, useEffect } from "react";
import Searchbar from "./Searchbar";
import {
  User,
  ChevronDown,
  Heart,
  Package,
  Gift,
  Bell,
  Headphones,
  Download,
  Megaphone,
  ShoppingCart,
  BadgeDollarSign,
  MapPin,
  Store,
  Sparkles,
  Shirt,
  Smartphone,
  Laptop,
  Home,
  WashingMachine,
  ToyBrick,
  UtensilsCrossed,
  Car,
  Dumbbell,
  BookOpen,
  Sofa,
  ShoppingBag,
} from "lucide-react";

const CATEGORIES = [
  { label: "For You", icon: <ShoppingBag size={18} /> },
  { label: "Fashion", icon: <Shirt size={18} /> },
  { label: "Mobiles", icon: <Smartphone size={18} /> },
  { label: "Beauty", icon: <Heart size={18} /> },
  { label: "Electronics", icon: <Laptop size={18} /> },
  { label: "Home", icon: <Home size={18} /> },
  { label: "Appliances", icon: <WashingMachine size={18} /> },
  { label: "Toys & Baby", icon: <ToyBrick size={18} /> },
  { label: "Food & More", icon: <UtensilsCrossed size={18} /> },
  { label: "Auto Accessories", icon: <Car size={18} /> },
  { label: "Sports", icon: <Dumbbell size={18} /> },
  { label: "Books", icon: <BookOpen size={18} /> },
  { label: "Furniture", icon: <Sofa size={18} /> },
];

export default function Header() {
  const [activeTab, setActiveTab] = useState("Flipkart");
  const [activeCategory, setActiveCategory] = useState("Electronics");
  const [hideIcons, setHideIcons] = useState(false);

  const categories = useMemo(() => CATEGORIES, []);

  useEffect(() => {
    const handleScroll = () => {
      setHideIcons(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="mx-auto w-full max-w-6xl px-4">

        {/* Top Section */}
        <div className="py-3">

          {/* Row 1 */}
          <div className="flex items-center justify-between gap-4">

            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab("Flipkart")}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${
                  activeTab === "Flipkart"
                    ? "bg-yellow-300 text-slate-900"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-700 text-white font-black">
                  f
                </span>
                Flipkart
              </button>

              <button className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold bg-slate-100 text-slate-700">
                ✈ Travel
              </button>
            </div>

            {/* Location */}
            <button className="flex items-center gap-2 text-sm">
              <MapPin size={18} />
              <span className="font-medium">Location not set</span>
              <span className="text-blue-600 font-medium">
                Select delivery location
              </span>
              <span className="text-blue-600">›</span>
            </button>
          </div>

          {/* Row 2 */}
          <div className="mt-4 flex items-center gap-5 border-b border-slate-200 pb-3">

            {/* Search */}
            <div className="flex flex-1 border-2 border-blue-500 rounded-xl px-3">
              <Searchbar />
            </div>

            {/* Right Buttons */}
            <div className="flex items-center gap-6 text-sm relative z-[999]">

              {/* Login */}
              <div className="relative group">
                <button className="flex items-center gap-2 hover:text-blue-600 py-2">
                  <User size={18} />
                  Login
                  <ChevronDown size={16} />
                </button>

                <div className="absolute right-0 top-full mt-1 hidden group-hover:block w-72 bg-white shadow-2xl rounded-xl border z-[9999]">

                  <div className="flex justify-between px-5 py-4 border-b">
                    <span>New customer?</span>
                    <span className="text-blue-600 font-semibold cursor-pointer">
                      Sign Up
                    </span>
                  </div>

                  {[
                    { icon: <User size={16} />, text: "My Profile" },
                    { icon: <Package size={16} />, text: "Orders" },
                    { icon: <Heart size={16} />, text: "Wishlist" },
                    { icon: <Store size={16} />, text: "Become a Seller" },
                    { icon: <BadgeDollarSign size={16} />, text: "Rewards" },
                    { icon: <Gift size={16} />, text: "Gift Cards" },
                    { icon: <Bell size={16} />, text: "Notifications" },
                    { icon: <Headphones size={16} />, text: "Customer Care" },
                    { icon: <Megaphone size={16} />, text: "Advertise" },
                    { icon: <Download size={16} />, text: "Download App" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="px-5 py-3 hover:bg-gray-100 cursor-pointer flex items-center gap-3"
                    >
                      {item.icon}
                      {item.text}
                    </div>
                  ))}
                </div>
              </div>

              {/* More */}
              <div className="relative group">
                <button className="flex items-center gap-2 hover:text-blue-600 py-2">
                  More
                  <ChevronDown size={16} />
                </button>

                <div className="absolute right-0 top-full mt-1 hidden group-hover:block w-60 bg-white shadow-2xl rounded-xl border z-[9999]">

                  <div className="px-5 py-3 font-semibold border-b">
                    More
                  </div>

                  {[
                    { icon: <Store size={16} />, text: "Become a Seller" },
                    { icon: <Bell size={16} />, text: "Notification Settings" },
                    { icon: <Headphones size={16} />, text: "24x7 Customer Care" },
                    { icon: <Megaphone size={16} />, text: "Advertise" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="px-5 py-3 hover:bg-gray-100 cursor-pointer flex items-center gap-3"
                    >
                      {item.icon}
                      {item.text}
                    </div>
                  ))}
                </div>
              </div>

              {/* Cart */}
              <button className="flex items-center gap-2 hover:text-blue-600">
                <ShoppingCart size={18} />
                Cart
              </button>

            </div>
          </div>
        </div>

        {/* Categories */}
        <nav className="no-scrollbar flex items-center justify-between gap-2 overflow-x-auto py-2 ">
          {categories.map((c) => (
            <button
              key={c.label}
              onClick={() => setActiveCategory(c.label)}
              className="group relative flex shrink-0 flex-col items-center justify-center px-3 py-2 text-[12px] font-semibold text-slate-900 overflow-hidden min-w-18 hover:bg-blue-200/70 "
            >
              {/* Icon */}
              <span
                className={`flex items-center justify-center transition-all duration-300  ${
                  hideIcons
                    ? "-translate-y-8 opacity-0 h-0"
                    : "translate-y-0 opacity-100"
                }`}
              >
                {c.icon}
              </span>

              {/* Label */}
              <span className={`${hideIcons ? "-mt-1" : "mt-0"}`}>
                {c.label}
              </span>

              {/* Underline */}
              <span
                className={`absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-blue-700 ${
                  activeCategory === c.label
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                }`}
              />
            </button>
          ))}
        </nav>

      </div>
    </header>
  );
}