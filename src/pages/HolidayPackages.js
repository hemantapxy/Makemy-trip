import { useNavigate } from "react-router-dom";

export default function HolidayPackages() {
  const navigate = useNavigate();

  const packages = [
    {
      id: 1,
      name: "Goa Beach Escape",
      duration: "3 Nights, 4 Days",
      price: "₹12,500",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 2,
      name: "Himalayan Adventure",
      duration: "5 Nights, 6 Days",
      price: "₹25,000",
      image: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 3,
      name: "Kerala Backwaters",
      duration: "4 Nights, 5 Days",
      price: "₹18,000",
      image: "https://images.unsplash.com/photo-1583847262110-0fce5943fc7b?auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 4,
      name: "Rajasthan Royal Tour",
      duration: "6 Nights, 7 Days",
      price: "₹30,000",
      image: "https://images.unsplash.com/photo-1606741960905-3427c7e2da5f?auto=format&fit=crop&w=800&q=60",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="max-w-7xl mx-auto mt-8 bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Holiday Packages</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {packages.map((pkg) => (
            <div key={pkg.id} className="bg-white border rounded-xl shadow-sm hover:shadow-lg transition">
              <img
                src={pkg.image}
                alt={pkg.name}
                className="w-full h-40 rounded-t-xl object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-800">{pkg.name}</h3>
                <p className="text-gray-500 text-sm">{pkg.duration}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-blue-600 font-bold">{pkg.price}</span>
                  <button
                    className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition text-sm"
                    onClick={() => navigate(`/book/${pkg.id}`)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
