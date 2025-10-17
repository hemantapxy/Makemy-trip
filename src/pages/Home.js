import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Facebook, Linkedin, Instagram, Twitter } from "lucide-react";

export default function Home() {
  const [activeOfferTab, setActiveOfferTab] = useState("All Offers");
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => setShowPopup(false);
  const goToHotels = () => navigate("/hotels");

  const hotels = [
    {
      name: "ESSOTTO RECREATION HUB",
      location: "KIADB Export Promotion Industrial Area",
      rating: 3.8,
      price: "₹302",
      image:
        "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTc3M3wwfDF8c2VhcmNofDJ8fGhvdGVsfGVufDB8fHx8MTY5NzcxNjM3Ng&ixlib=rb-4.0.3&q=80&w=400",
      stars: "★★★☆☆",
    },
    {
      name: "Welcomhotel by ITC Hotels",
      location: "Richmond Road",
      rating: 4.4,
      price: "₹7,125",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      stars: "★★★★★",
    },
    {
      name: "The Chancery Pavilion",
      location: "Ashok Nagar",
      rating: 4.1,
      price: "₹3,750",
      image:
        "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMTc3M3wwfDF8c2VhcmNofDJ8fGhvdGVsfGVufDB8fHx8MTY5NzcxNjM3Ng&ixlib=rb-4.0.3&q=80&w=400",
      stars: "★★★★★",
    },
    {
      name: "Keys Select by Lemon Tree Hotels",
      location: "Whitefield",
      rating: 4.1,
      price: "₹2,995",
      image:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      stars: "★★★★☆",
    },
  ];

  const offersTabs = [
    "All Offers",
    "Bank Offers",
    "Flights",
    "Hotels",
    "Holidays",
    "Trains",
    "Cabs",
    "Bus",
    "Forex",
    "More",
  ];

  const offers = [
    {
      title: "For Your Diwali Trip Back Home",
      category: "CABS",
      desc: "Up to ₹1001 OFF* on Buses, Cabs & Trains.",
      image:
        "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
    {
      title: "LIVE NOW: Sale by IndiGo",
      category: "DOM FLIGHTS",
      desc: "With flight fares starting @ ₹2,390*.",
      image:
        "https://images.unsplash.com/photo-1582719478183-6a5d3d1d1ec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
    {
      title: "Last-minute Deals on Packages",
      category: "HOLIDAYS",
      desc: "Book your trip for the upcoming festive long weekend. Use Code: MOSTWANTED.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
    {
      title: "Perfect Stays for Every You",
      category: "INTL FLIGHTS",
      desc: "Pick from 45+ Hotel Brands by Accor at over 5,700 destinations.",
      image:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 relative">
   
     
      <section className="max-w-7xl mx-auto mt-8 bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-semibold text-gray-800">For your stay in Bangalore</h2>
        <p className="text-gray-500 mb-4">Fri, 17 Oct 25 – Mon, 20 Oct 25</p>
        <div className="flex overflow-x-auto gap-5 pb-2">
          {hotels.map((hotel, i) => (
            <div key={i} className="min-w-[250px] bg-white border rounded-xl shadow-sm hover:shadow-lg transition">
              <img src={hotel.image} alt={hotel.name} className="w-full h-40 rounded-t-xl object-cover" />
              <div className="p-3">
                <h3 className="font-semibold text-gray-800 text-sm">{hotel.name}</h3>
                <p className="text-gray-500 text-xs">{hotel.location}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-blue-600 font-bold text-sm">{hotel.price} <span className="text-gray-500 font-normal text-xs">/night</span></span>
                  <span className="text-sm text-gray-600">{hotel.stars}</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">⭐ {hotel.rating}/5</div>
                <button
                  className="mt-2 w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm"
                  onClick={goToHotels}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      
      <section className="max-w-7xl mx-auto mt-8 bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Offers</h2>
        <div className="flex flex-wrap gap-5 border-b pb-2">
          {offersTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveOfferTab(tab)}
              className={`pb-1 text-sm font-medium ${
                activeOfferTab === tab ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-blue-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {offers.map((offer, i) => (
            <div key={i} className="flex items-center bg-white border rounded-xl shadow-sm hover:shadow-lg transition p-3">
              <img src={offer.image} alt={offer.title} className="w-28 h-24 rounded-lg object-cover" />
              <div className="ml-4">
                <p className="text-xs text-gray-500 font-semibold">{offer.category}</p>
                <h3 className="text-lg font-semibold text-gray-800">{offer.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{offer.desc}</p>
                <button className="text-blue-600 font-semibold text-sm" onClick={goToHotels}>
                  BOOK NOW
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

 
      <footer className="bg-gray-100 mt-10 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-6">
          <p className="text-gray-600">© 2025 MakeMyTrip | All rights reserved.</p>
          <div className="flex gap-4 text-gray-600">
            <Facebook className="w-5 h-5 hover:text-blue-600 cursor-pointer" />
            <Linkedin className="w-5 h-5 hover:text-blue-600 cursor-pointer" />
            <Instagram className="w-5 h-5 hover:text-pink-500 cursor-pointer" />
            <Twitter className="w-5 h-5 hover:text-blue-400 cursor-pointer" />
          </div>
        </div>
      </footer>


      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full relative p-6 animate-slideUp">
            <button onClick={closePopup} className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl font-bold">&times;</button>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Special Offer!</h2>
            <p className="text-gray-600 mb-4">Get 20% off on your first hotel booking. Limited time offer!</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition" onClick={goToHotels}>Book Now</button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideUp {
          0% { transform: translateY(50px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-slideUp { animation: slideUp 0.4s ease-out; }
      `}</style>
    </div>
  );
}
