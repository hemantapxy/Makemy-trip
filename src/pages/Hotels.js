import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [cityFilter, setCityFilter] = useState("");
  const [maxPrice, setMaxPrice] = useState(10000);
  const navigate = useNavigate();

  useEffect(() => {
    // Dummy data
    const data = [
      { _id: 1, name: "Taj Palace", city: "Delhi", state: "Delhi", price: 5000, image: "https://picsum.photos/300/200?1" },
      { _id: 2, name: "The Oberoi", city: "Bengaluru", state: "Karnataka", price: 4000, image: "https://picsum.photos/300/200?2" },
      { _id: 3, name: "Hotel Sea View", city: "Mumbai", state: "Maharashtra", price: 3500, image: "https://picsum.photos/300/200?3" },
      { _id: 4, name: "Leela Palace", city: "Jaipur", state: "Rajasthan", price: 6000, image: "https://picsum.photos/300/200?4" },
      { _id: 5, name: "Radisson Blu", city: "Pune", state: "Maharashtra", price: 3200, image: "https://picsum.photos/300/200?5" },
      { _id: 6, name: "ITC Gardenia", city: "Bengaluru", state: "Karnataka", price: 4200, image: "https://picsum.photos/300/200?6" },
    ];
    setHotels(data);
  }, []);

  // Filtered hotels based on user input
  const filteredHotels = hotels.filter(
    (hotel) =>
      hotel.city.toLowerCase().includes(cityFilter.toLowerCase()) &&
      hotel.price <= maxPrice
  );

  // Extract unique cities for filter
  const uniqueCities = [...new Set(hotels.map((h) => h.city))];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center">
          🏨 Find Your Perfect Hotel
        </h1>

        {/* Main layout: sidebar + hotels */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="bg-white shadow-md rounded-lg p-6 md:col-span-1">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              🔍 Filters
            </h2>

            {/* City Filter */}
            <div className="mb-6">
              <label className="block text-gray-600 font-medium mb-2">
                City
              </label>
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              >
                <option value="">All Cities</option>
                {uniqueCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="mb-6">
              <label className="block text-gray-600 font-medium mb-2">
                Max Price: ₹{maxPrice}
              </label>
              <input
                type="range"
                min="2000"
                max="10000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </div>

            {/* Reset Filters */}
            <button
              onClick={() => {
                setCityFilter("");
                setMaxPrice(10000);
              }}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Reset Filters
            </button>
          </aside>

          {/* Hotels Grid */}
          <section className="md:col-span-3">
            {filteredHotels.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredHotels.map((hotel) => (
                  <div
                    key={hotel._id}
                    className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition"
                  >
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <h2 className="text-xl font-bold text-gray-800">
                        {hotel.name}
                      </h2>
                      <p className="text-gray-600">{hotel.city}, {hotel.state}</p>
                      <p className="text-blue-600 font-semibold mt-2">
                        ₹{hotel.price} / night
                      </p>
                      <button
                        onClick={() => navigate(`/book/${hotel._id}`)}
                        className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-gray-600 py-10">
                <p className="text-lg">No hotels match your filters.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
