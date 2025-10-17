import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Trains() {
  const navigate = useNavigate();

  const allTrains = [
    { id: 1, name: "Shatabdi Express", from: "Bangalore", to: "Chennai", departure: "08:00 AM", arrival: "02:00 PM", price: 1200, seatType: "AC", image: "https://picsum.photos/400/200?random=1" },
    { id: 2, name: "Rajdhani Express", from: "Delhi", to: "Mumbai", departure: "06:00 PM", arrival: "06:00 AM", price: 2500, seatType: "AC", image: "https://picsum.photos/400/200?random=2" },
    { id: 3, name: "Duronto Express", from: "Kolkata", to: "Bangalore", departure: "07:00 AM", arrival: "09:00 PM", price: 900, seatType: "Sleeper", image: "https://picsum.photos/400/200?random=3" },
    { id: 4, name: "Garib Rath", from: "Hyderabad", to: "Chennai", departure: "10:00 AM", arrival: "06:00 PM", price: 700, seatType: "Sleeper", image: "https://picsum.photos/400/200?random=4" },
  ];

  const [seatFilter, setSeatFilter] = useState("All");
  const [maxPrice, setMaxPrice] = useState(5000);

  const filteredTrains = allTrains.filter(train => {
    return (seatFilter === "All" || train.seatType === seatFilter) && train.price <= maxPrice;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="max-w-7xl mx-auto mt-8 bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Trains</h2>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div>
            <label className="font-semibold mr-2">Seat Type:</label>
            <select
              value={seatFilter}
              onChange={(e) => setSeatFilter(e.target.value)}
              className="border px-2 py-1 rounded-lg"
            >
              <option value="All">All</option>
              <option value="Sleeper">Sleeper</option>
              <option value="AC">AC</option>
            </select>
          </div>

          <div>
            <label className="font-semibold mr-2">Max Price:</label>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="border px-2 py-1 rounded-lg w-32"
            />
          </div>
        </div>

        {/* Train List */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredTrains.map((train) => (
            <div key={train.id} className="bg-white border rounded-xl shadow-sm hover:shadow-lg transition">
              <img src={train.image} alt={train.name} className="w-full h-40 rounded-t-xl object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-gray-800">{train.name}</h3>
                <p className="text-gray-500 text-sm">{train.from} → {train.to}</p>
                <p className="text-gray-500 text-sm">Departure: {train.departure} | Arrival: {train.arrival}</p>
                <p className="text-gray-500 text-sm">Seat: {train.seatType}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-blue-600 font-bold">₹{train.price}</span>
                  <button
                    className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition text-sm"
                    onClick={() => navigate(`/book/${train.id}`)}
                  >
                    Book Train
                  </button>
                </div>
              </div>
            </div>
          ))}
          {filteredTrains.length === 0 && (
            <p className="text-gray-500 col-span-full text-center mt-4">No trains found for selected filters.</p>
          )}
        </div>
      </section>
    </div>
  );
}
