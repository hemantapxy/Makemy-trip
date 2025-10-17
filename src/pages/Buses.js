import { useNavigate } from "react-router-dom";

export default function Buses() {
  const navigate = useNavigate();

  const buses = [
    {
      id: 1,
      name: "Volvo AC Sleeper",
      from: "Bangalore",
      to: "Chennai",
      departure: "09:00 PM",
      arrival: "06:00 AM",
      price: "₹850",
      image: "https://picsum.photos/400/200?random=11",
    },
    {
      id: 2,
      name: "Non-AC Seater",
      from: "Hyderabad",
      to: "Bangalore",
      departure: "07:00 AM",
      arrival: "07:00 PM",
      price: "₹600",
      image: "https://picsum.photos/400/200?random=12",
    },
    {
      id: 3,
      name: "Volvo AC Semi-Sleeper",
      from: "Delhi",
      to: "Agra",
      departure: "08:00 PM",
      arrival: "05:00 AM",
      price: "₹1,100",
      image: "https://picsum.photos/400/200?random=13",
    },
    {
      id: 4,
      name: "Non-AC Sleeper",
      from: "Kolkata",
      to: "Bhubaneswar",
      departure: "06:00 PM",
      arrival: "06:00 AM",
      price: "₹700",
      image: "https://picsum.photos/400/200?random=14",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="max-w-7xl mx-auto mt-8 bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Buses</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {buses.map((bus) => (
            <div key={bus.id} className="bg-white border rounded-xl shadow-sm hover:shadow-lg transition">
              <img
                src={bus.image}
                alt={bus.name}
                className="w-full h-40 rounded-t-xl object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-800">{bus.name}</h3>
                <p className="text-gray-500 text-sm">
                  {bus.from} → {bus.to}
                </p>
                <p className="text-gray-500 text-sm">
                  Departure: {bus.departure} | Arrival: {bus.arrival}
                </p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-blue-600 font-bold">{bus.price}</span>
                  <button
                    className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition text-sm"
                    onClick={() => navigate(`/book/${bus.id}`)}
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
