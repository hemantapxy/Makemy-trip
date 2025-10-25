import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import PDFDocument from "pdfkit";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000;
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;

// Connect MongoDB
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Models
const otpSchema = new mongoose.Schema({
  email: { type: String, required: true },
  code: { type: String, required: true },
  used: { type: Boolean, default: false },
  expiresAt: { type: Date, required: true },
}, { timestamps: true });

const bookingSchema = new mongoose.Schema({
  hotelId: { type: String, required: true },
  hotelName: String,
  price: Number,
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  date: { type: Date, required: true },
  otpVerified: { type: Boolean, default: false },
}, { timestamps: true });

const OTP = mongoose.model("OTP", otpSchema);
const Booking = mongoose.model("Booking", bookingSchema);

// Nodemailer transporter
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: { user: EMAIL_USER, pass: EMAIL_PASS },
});

transporter.verify()
  .then(() => console.log("✅ Mail transporter verified"))
  .catch(err => console.warn("⚠️ Mail transporter failed:", err.message));

// --- Helpers ---
function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
}

async function sendOtpEmail(email, code) {
  await transporter.sendMail({
    from: EMAIL_USER,
    to: email,
    subject: "Your OTP for Booking",
    html: `<p>Your OTP for booking is: <strong>${code}</strong> (expires in 5 minutes).</p>`,
  });
}

function createInvoicePdfBuffer(booking) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument();
    const chunks = [];
    doc.on("data", chunk => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.fontSize(20).text("Booking Invoice", { align: "center" });
    doc.moveDown();
    doc.fontSize(12).text(`Invoice for: ${booking.name}`);
    doc.text(`Email: ${booking.email}`);
    doc.text(`Phone: ${booking.phone}`);
    doc.text(`Hotel: ${booking.hotelName || booking.hotelId}`);
    doc.text(`Date: ${new Date(booking.date).toDateString()}`);
    doc.text(`Amount: ₹${booking.price || 0}`);
    doc.moveDown();
    doc.text("Thank you for booking with us!");
    doc.end();
  });
}

async function sendBookingEmailWithInvoice(booking) {
  const pdfBuffer = await createInvoicePdfBuffer(booking);
  await transporter.sendMail({
    from: EMAIL_USER,
    to: booking.email,
    subject: "Booking Confirmation & Invoice",
    html: `<p>Dear ${booking.name}, your booking is confirmed. Please find the attached invoice.</p>`,
    attachments: [{ filename: "invoice.pdf", content: pdfBuffer }],
  });
}

// --- Routes ---

// Send OTP
app.post("/send-otp", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email required" });
    const code = generateOtp();
    const otpDoc = new OTP({ email, code, expiresAt: new Date(Date.now() + 5*60*1000) });
    await otpDoc.save();
    await sendOtpEmail(email, code);
    res.json({ message: "OTP sent to email" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to send OTP" });
  }
});

// Verify OTP
app.post("/verify-otp", async (req, res) => {
  try {
    const { email, code } = req.body;
    const otp = await OTP.findOne({ email, code, used: false });
    if (!otp) return res.status(400).json({ message: "Invalid OTP" });
    if (otp.expiresAt < new Date()) return res.status(400).json({ message: "OTP expired" });
    otp.used = true;
    await otp.save();
    res.json({ message: "OTP verified successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "OTP verification failed" });
  }
});

// Book Hotel
app.post("/book", async (req, res) => {
  try {
    const { hotelId, hotelName, price, name, email, phone, date } = req.body;
    if (!hotelId || !name || !email || !phone || !date) return res.status(400).json({ message: "Missing fields" });

    // Ensure OTP verified
    const verifiedOtp = await OTP.findOne({ email, used: true }).sort({ updatedAt: -1 });
    if (!verifiedOtp) return res.status(400).json({ message: "Email not verified. Please verify OTP first." });

    const booking = new Booking({ hotelId, hotelName, price, name, email, phone, date, otpVerified: true });
    await booking.save();

    await sendBookingEmailWithInvoice(booking);

    res.status(201).json({ message: "Booking confirmed & invoice sent", bookingId: booking._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Booking failed" });
  }
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
