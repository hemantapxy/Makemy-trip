import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config(); 

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/hotelBooking";
const PORT = process.env.PORT || 5000;
const EMAIL_USER = process.env.EMAIL_USER; 
const EMAIL_PASS = process.env.EMAIL_PASS; 


mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

const db = mongoose.connection;
db.on("connected", () => console.log("🔗 mongoose connection open"));
db.on("error", (err) => console.error("❌ mongoose connection error:", err));
db.on("disconnected", () => console.warn("⚠️ mongoose disconnected"));


const bookingSchema = new mongoose.Schema({
  hotelId: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  date: { type: Date, required: true },
}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

transporter.verify()
  .then(() => console.log("✅ Mail transporter verified"))
  .catch(err => console.error("❌ Mail transporter verify failed:", err));


app.post("/book", async (req, res) => {
  try {
    const { hotelId, name, email, phone, date } = req.body;
    if (!hotelId || !name || !email || !phone || !date) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newBooking = new Booking({ hotelId, name, email, phone, date: new Date(date) });
    await newBooking.save();

    const mailOptions = {
      from: EMAIL_USER,
      to: email,
      subject: "Booking Confirmation",
      html: `
        <h2>Booking Confirmed ✅</h2>
        <p>Dear ${name},</p>
        <p>Your hotel booking has been confirmed.</p>
        <ul>
          <li>Hotel ID: ${hotelId}</li>
          <li>Name: ${name}</li>
          <li>Email: ${email}</li>
          <li>Phone: ${phone}</li>
          <li>Date: ${new Date(date).toDateString()}</li>
        </ul>
        <p>Thank you for booking with us!</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ message: "Booking confirmed. Thank you!" });
  } catch (err) {
    console.error("Booking error:", err);
    res.status(500).json({ message: "Error processing booking" });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
