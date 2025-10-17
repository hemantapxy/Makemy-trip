import { useNavigate } from "react-router-dom";

export default function Homestays() {
  const navigate = useNavigate();
  const goToBooking = () => navigate("/hotels"); // redirect to booking page or hotels

  const homestays = [
    {
      name: "Cozy Villa in Whitefield",
      location: "Whitefield, Bangalore",
      rating: 4.5,
      price: "₹3,200",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      stars: "★★★★☆",
    },
    {
      name: "Lakeview Homestay",
      location: "Hebbal, Bangalore",
      rating: 4.8,
      price: "₹4,500",
      image:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      stars: "★★★★★",
    },
    {
      name: "Modern Apartment Villa",
      location: "Koramangala, Bangalore",
      rating: 4.2,
      price: "₹2,900",
      image:
        "https://images.unsplash.com/photo-1598928506312-d5c64d7e2e03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      stars: "★★★★☆",
    },
    {
      name: "Luxury Homestay Retreat",
      location: "Sarjapur, Bangalore",
      rating: 4.7,
      price: "₹5,200",
      image:
        "https://images.unsplash.com/photo-1572120360610-d971b9b63969?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      stars: "★★★★★",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md py-4">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl font-bold text-gray-800">Homestays & Villas in Bangalore</h1>
          <p className="text-gray-500 mt-1">Find the perfect stay for your trip</p>
        </div>
      </header>

      <section className="max-w-7xl mx-auto mt-8 bg-white rounded-xl shadow p-6">
        <div className="flex overflow-x-auto gap-5 pb-4">
          {homestays.map((home, i) => (
            <div key={i} className="min-w-[250px] bg-white border rounded-xl shadow-sm hover:shadow-lg transition">
              <img
                src={home.image}
                alt={home.name}
                className="w-full h-40 rounded-t-xl object-cover"
              />
              <div className="p-3">
                <h3 className="font-semibold text-gray-800 text-sm">{home.name}</h3>
                <p className="text-gray-500 text-xs">{home.location}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-blue-600 font-bold text-sm">
                    {home.price}{" "}
                    <span className="text-gray-500 font-normal text-xs">/night</span>
                  </span>
                  <span className="text-sm text-gray-600">{home.stars}</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">⭐ {home.rating}/5</div>
                <button
                  className="mt-2 w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm"
                  onClick={goToBooking}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-gray-100 mt-10 py-6 text-center text-gray-600 text-sm">
        © 2025 MakeMyTrip Clone | All rights reserved.
      </footer>
    </div>
  );
}
