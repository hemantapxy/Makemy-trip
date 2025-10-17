import { useState } from "react";
import { useParams } from "react-router-dom";

export default function BookingFormTrain() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    journeyType: "One-way",
    from: "",
    to: "",
    date: "",
    seatType: "Sleeper",
    name: "",
    age: "",
    gender: "Male",
    email: "",
    phone: "",
  });
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, type: "train", itemId: id }),
      });

      if (res.ok) {
        setShowPopup(true);
        setFormData({
          journeyType: "One-way",
          from: "",
          to: "",
          date: "",
          seatType: "Sleeper",
          name: "",
          age: "",
          gender: "Male",
          email: "",
          phone: "",
        });
      } else alert("Booking failed. Try again!");
    } catch (err) {
      console.error(err);
      alert("Error submitting booking.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10">
      <div className="bg-white shadow-xl rounded-xl w-full max-w-2xl p-6">
        <h2 className="text-3xl font-bold text-center mb-6">OSRTC Train Booking</h2>

        <div className="flex justify-center gap-8 mb-6">
          {["One-way", "Round-trip"].map((type) => (
            <label key={type} className="flex items-center gap-2">
              <input
                type="radio"
                name="journeyType"
                value={type}
                checked={formData.journeyType === type}
                onChange={handleChange}
                className="accent-blue-600"
              />
              {type}
            </label>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text" name="from" placeholder="From" value={formData.from} onChange={handleChange}
              required className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="text" name="to" placeholder="To" value={formData.to} onChange={handleChange}
              required className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="date" name="date" value={formData.date} onChange={handleChange} required
              className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400" />
            <select name="seatType" value={formData.seatType} onChange={handleChange}
              className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400">
              <option value="Sleeper">Sleeper</option>
              <option value="AC">AC</option>
              <option value="Non-AC">Non-AC</option>
            </select>
          </div>

          <h3 className="text-xl font-semibold mt-4 mb-2 text-gray-700">Passenger Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange}
              required className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400" />
            <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} required
              className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select name="gender" value={formData.gender} onChange={handleChange}
              className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400">
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange}
              required className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400" />
          </div>

          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange}
            required className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400" />

          <button type="submit" className="mt-4 bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition">
            Book Now
          </button>
        </form>
      </div>

      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center max-w-sm">
            <h3 className="text-xl font-semibold mb-2">Booking Confirmed!</h3>
            <p className="mb-4">Your train booking has been successfully submitted. Check your email for details.</p>
            <button onClick={() => setShowPopup(false)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
