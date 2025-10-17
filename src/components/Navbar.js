import { Link } from "react-router-dom";
import { Plane, Building, Home, Gift, Train, Bus, Car, Globe2, Briefcase, Ship, CreditCard, Shield } from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3 border-b">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          MakeMyTrip 
        </Link>

        <nav className="flex items-center gap-6 text-gray-700">
          <Link to="/hotels" className="hover:text-blue-600 font-medium">Hotels</Link>
          <Link to="/homestays" className="hover:text-blue-600 font-medium">Homestays & Villas</Link>
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
            Login
          </button>
        </nav>
      </div>

      <div className="flex justify-center bg-white border-b shadow-sm overflow-x-auto">
        <div className="flex gap-10 py-3 text-sm font-medium text-gray-700">
          <NavItem icon={<Plane className="w-5 h-5" />} label="Flights" link="/" />
          <NavItem icon={<Building className="w-5 h-5" />} label="Hotels" link="/hotels" />
          <NavItem icon={<Home className="w-5 h-5" />} label="Homestays & Villas" link="/homestays"/>
          <NavItem icon={<Gift className="w-5 h-5" />} label="Holiday Packages" link="/holiday-packages" />

          <NavItem icon={<Train className="w-5 h-5" />} label="Trains" link="/trains" />

       <NavItem icon={<Bus className="w-5 h-5" />} label="Buses" link="/buses" />

          <NavItem icon={<Car className="w-5 h-5" />} label="Cabs" />
          <NavItem icon={<Globe2 className="w-5 h-5" />} label="Tours & Attractions" />
          <NavItem icon={<Briefcase className="w-5 h-5" />} label="Visa" />
          <NavItem icon={<Ship className="w-5 h-5" />} label="Cruise" />
          <NavItem icon={<CreditCard className="w-5 h-5" />} label="Forex Card & Currency" />
          <NavItem icon={<Shield className="w-5 h-5" />} label="Travel Insurance" />
        </div>
      </div>
    </header>
  );
}

function NavItem({ icon, label, link = "#" }) {
  return (
    <Link
      to={link}
      className="flex flex-col items-center gap-1 hover:text-blue-600 transition"
    >
      {icon}
      <span className="text-xs">{label}</span>
    </Link>
  );
}
