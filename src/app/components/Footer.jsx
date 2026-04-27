import { Phone, Briefcase, Gift, Megaphone, CircleHelp } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

const cards = [
    { id: 1, name: "VISA", color: "text-blue-700" },
    { id: 2, name: "Mastercard", logo: "🔴🟠" },
    { id: 3, name: "Maestro", logo: "🔴🔵" },
    { id: 4, name: "American Express", color: "text-blue-600" },
    { id: 5, name: "Diners", color: "text-blue-800" },
    { id: 6, name: "Discover", color: "text-orange-500" },
    { id: 7, name: "RuPay", color: "text-blue-700" },
    { id: 8, name: "Net Banking" },
    { id: 9, name: "Cash On Delivery" },
    { id: 10, name: "Easy EMI" },
  ];

export default function Footer() {
  return (
    <footer className="w-full bg-[#212121] text-white pt-10 mt-10">
      
      {/* Top Section */}
      <div className="max-w-400 mx-auto px-2 grid grid-cols-6 gap-10 pb-10 border-b border-gray-700 items-start pt-6">

        {/* About */}
        <div>
          <h3 className="text-gray-400 text-sm mb-4 uppercase">About</h3>
          <ul className="space-y-1 text-[15px] font-medium">
            <li>Contact Us</li>
            <li>About Us</li>
            <li>Careers</li>
            <li>Flipkart Stories</li>
            <li>Press</li>
            <li>Corporate Information</li>
          </ul>
        </div>

        {/* Group Companies */}
        <div>
          <h3 className="text-gray-400 text-sm mb-4 uppercase">
            Group Companies
          </h3>
          <ul className="space-y-1 text-[15px] font-medium">
            <li>Myntra</li>
            <li>Cleartrip</li>
            <li>Shopsy</li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="text-gray-400 text-sm mb-4 uppercase">Help</h3>
          <ul className="space-y-1 text-[15px] font-medium">
            <li>Payments</li>
            <li>Shipping</li>
            <li>Cancellation & Returns</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* Consumer Policy */}
        <div>
          <h3 className="text-gray-400 text-sm mb-4 uppercase">
            Consumer Policy
          </h3>
          <ul className="space-y-1 text-[15px] font-medium">
            <li>Cancellation & Returns</li>
            <li>Terms Of Use</li>
            <li>Security</li>
            <li>Privacy</li>
            <li>Sitemap</li>
            <li>Grievance Redressal</li>
            <li>EPR Compliance</li>
            <li>FSSAI Food Safety Connect App</li>
          </ul>
        </div>

        {/* Mail Us */}
        <div className="border-l border-white pl-10">
          <h3 className="text-gray-400 text-sm mb-4">Mail Us:</h3>

          <p className="text-[13px] leading-8 text-white">
            Flipkart Internet Private Limited, <br />
            Buildings Alyssa, Begonia & <br />
            Clove Embassy Tech Village, <br />
            Outer Ring Road, Devarabeesanahalli Village, <br />
            Bengaluru, 560103, <br />
            Karnataka, India
          </p>

          <h4 className="text-gray-400 text-sm mt-6 mb-3">Social:</h4>

          <div className="flex gap-5 text-white text-2xl">
            <FaFacebook />
            <FaXTwitter />
            <FaYoutube />
            <FaInstagram />
          </div>
        </div>

        {/* Registered Office */}
        <div>
          <h3 className="text-gray-400 text-sm mb-4">
            Registered Office Address:
          </h3>

          <p className="text-[15px] leading-8 text-white">
            Flipkart Internet Private Limited, <br />
            Buildings Alyssa, Begonia & <br />
            Clove Embassy Tech Village, <br />
            Outer Ring Road, Devarabeesanahalli Village, <br />
            Bengaluru, 560103, <br />
            Karnataka, India <br />
            CIN : U51109KA2012PTC066107 <br />
            Telephone:
            <span className="text-blue-400">
              {" "}
              044-45614700 / 044-67415800
            </span>
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-400 mx-auto px-8 py-6 flex flex-wrap justify-between items-center gap-6 text-[15px]">

        <div className="flex items-center gap-2">
          <Briefcase size={16} className="text-yellow-400" />
          Become a Seller
        </div>

        <div className="flex items-center gap-2">
          <Megaphone size={16} className="text-yellow-400" />
          Advertise
        </div>

        <div className="flex items-center gap-2">
          <Gift size={16} className="text-yellow-400" />
          Gift Cards
        </div>

        <div className="flex items-center gap-2">
          <CircleHelp size={16} className="text-yellow-400" />
          Help Center
        </div>

        <div>© 2007-2026 Flipkart.com</div>

        {/* Payment Icons */}
        {/* <div className="flex gap-2 flex-wrap">
          {[
            "VISA",
            "Master",
            "Maestro",
            "Amex",
            "Discover",
            "RuPay",
            "Net Banking",
            "Cash On Delivery",
            "Easy EMI",
          ].map((item, index) => (
            <span
              key={index}
              className="bg-white text-black text-[11px] px-2 py-1 rounded"
            >
              {item}
            </span>
          ))}
        </div> */}
        <div className="flex flex-wrap gap-2 items-center">
      {cards.map((card) => (
        <div
          key={card.id}
          className="bg-white h-8 min-w-10.5 px-2 rounded-sm flex items-center justify-center text-[10px] font-semibold text-black shadow-sm"
        >
          {card.logo ? (
            <span>{card.logo}</span>
          ) : (
            <span className={card.color}>{card.name}</span>
          )}
        </div>
      ))}
    </div>  
      </div>
    </footer>
  );
}