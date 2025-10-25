import { useParams } from "react-router-dom";
import { useState } from "react";
import { QrReader } from "@blackbox-vision/react-qr-reader";

export default function BookingForm() {
  const { id, name: hotelName, price } = useParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const [paymentMode, setPaymentMode] = useState("None"); 
  const [qrScanResult, setQrScanResult] = useState("");
  const [showQrScanner, setShowQrScanner] = useState(false);
  const [loading, setLoading] = useState(false);

  // Send OTP
  const handleSendOtp = async () => {
    if (!email) return alert("Enter your email first!");
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      alert(data.message);
      setOtpSent(true);
    } catch (err) {
      console.error(err);
      alert("Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOtp = async () => {
    if (!otp) return alert("Enter OTP!");
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: otp }),
      });
      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        setOtpVerified(true);
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("OTP verification failed!");
    } finally {
      setLoading(false);
    }
  };

  // Submit Booking
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otpVerified) return alert("Please verify OTP first!");
    if (paymentMode === "QR" && qrScanResult === "") {
      return alert("Please scan the QR code for payment first!");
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
      setLoading(true);
      const res = await fetch("http://localhost:5000/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });
      const data = await res.json();
      alert(data.message);
      // Reset form
      setName(""); setEmail(""); setPhone(""); setDate("");
      setOtp(""); setOtpSent(false); setOtpVerified(false);
      setPaymentMode("None"); setQrScanResult("");
    } catch (err) {
      console.error(err);
      alert("Booking failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6 mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center text-blue-600">
        Hotel Booking Form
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
          disabled={otpVerified}
        />

        { !otpVerified && (
          <button
            type="button"
            onClick={handleSendOtp}
            className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600"
            disabled={loading}
          >
            {loading ? "Sending OTP..." : otpSent ? "Resend OTP" : "Send OTP"}
          </button>
        )}

        {otpSent && !otpVerified && (
          <div>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full border p-3 rounded-md focus:outline-blue-500 mt-2"
            />
            <button
              type="button"
              onClick={handleVerifyOtp}
              className="w-full bg-yellow-500 text-white py-2 rounded-md hover:bg-yellow-600 mt-2"
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </div>
        )}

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
                    if (!!error) console.error(error);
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
          disabled={!otpVerified || loading}
        >
          {loading ? "Processing..." : "Confirm Booking"}
        </button>
      </form>
    </div>
  );
}
