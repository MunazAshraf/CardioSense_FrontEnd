import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="text-white shadow-md" style={{background: "#9b2c2c"}}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide">
         CardioSense
        </h1>

        {/* Links */}
        <div className="space-x-6 hidden md:flex">
          <Link 
            to="/" 
            className="hover:text-gray-300 transition duration-300"
          >
            Home
          </Link>

          <Link 
            to="/about" 
            className="hover:text-gray-300 transition duration-300"
          >
            About
          </Link>

          <Link 
            to="/prediction" 
            className="hover:text-gray-300 transition duration-300"
          >
            Prediction
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;