import { useParams } from "react-router-dom";
import { useState } from "react";
import { QrReader } from "@blackbox-vision/react-qr-reader";

export default function BookingForm() {
  const { id, name: hotelName, price } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [phone, setPhone] = useState("");

  const [paymentMode, setPaymentMode] = useState("None"); // Cash / QR
  const [qrScanResult, setQrScanResult] = useState("");
  const [showQrScanner, setShowQrScanner] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (paymentMode === "QR" && qrScanResult === "") {
      alert("Please scan the QR code for payment first!");
      return;
    }

    const bookingData = {
      hotelId: id,
      hotelName,
      price,
      name,
      email,
      phone,
      date,
      paymentMode,
      paymentDetails: qrScanResult,
    };

    try {
      const response = await fetch("http://localhost:5000/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      const data = await response.json();
      alert(data.message);
    } catch (err) {
      console.error(err);
      alert("Error submitting booking!");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6 mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center text-blue-600">
        Booking Form
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-3 rounded-md focus:outline-blue-500"
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-md focus:outline-blue-500"
          required
        />
        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full border p-3 rounded-md focus:outline-blue-500"
          required
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border p-3 rounded-md focus:outline-blue-500"
          required
        />

        {/* Payment Mode */}
        <div className="space-y-2">
          <label className="font-semibold">Payment Mode:</label>
          <select
            value={paymentMode}
            onChange={(e) => setPaymentMode(e.target.value)}
            className="w-full border p-2 rounded-md"
          >
            <option value="None">Select Payment Mode</option>
            <option value="Cash">Cash</option>
            <option value="QR">QR Code</option>
          </select>
        </div>

        {/* QR Scanner */}
        {paymentMode === "QR" && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setShowQrScanner(!showQrScanner)}
              className="bg-blue-500 text-white px-4 py-2 rounded-md mb-2 hover:bg-blue-600"
            >
              {showQrScanner ? "Close QR Scanner" : "Open QR Scanner"}
            </button>

            {showQrScanner && (
              <div className="border p-2 rounded-md">
                <QrReader
                  onResult={(result, error) => {
                    if (!!result) {
                      setQrScanResult(result?.text);
                      setShowQrScanner(false);
                      alert("Payment scanned successfully!");
                    }
                    if (!!error) {
                      console.error(error);
                    }
                  }}
                  constraints={{ facingMode: "environment" }}
                  style={{ width: "100%" }}
                />
              </div>
            )}

            {qrScanResult && (
              <p className="text-green-600 mt-2">
                Payment Scanned: {qrScanResult}
              </p>
            )}
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700"
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
}
