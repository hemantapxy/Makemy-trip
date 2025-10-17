import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import BookingForm from "./pages/BookingForm";
import Homestays from "./pages/Homestays";
import HolidayPackages from "./pages/HolidayPackages";
import Trains from "./pages/Trains";
import Buses from "./pages/Buses";
import BookingFormTrain from "./pages/BookingFormTrain";



export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/homestays" element={<Homestays />} />
        <Route path="/book/:id" element={<BookingForm />} />
        <Route path="/holiday-packages" element={<HolidayPackages />} />
        <Route path="/trains" element={<Trains />} />
        <Route path="/buses" element={<Buses />} />
        <Route path="/book-train/:id" element={<BookingFormTrain />} />


      </Routes>
    </Router>
  );
}
