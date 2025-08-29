import { Link } from "react-router-dom"; 

export default function Header() {
  return (
    <header className="bg-[#BBDCE5] text-gray-800 shadow-md">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center p-4">
        
        {/* Logo + Title */}
        <Link to="/" className="flex items-center gap-3 mb-2 md:mb-0">
          <img
            src="/assets/logo.jpg"   
            alt="Pinoy Recipe Finder Logo"
            className="w-10 h-10 rounded-full object-cover"
          />
          <h1 className="text-2xl font-bold tracking-wide">
            Pinoy Recipe Finder
          </h1>
        </Link>

        {/* Navigation */}
        <nav className="space-x-4">
          <Link
            to="/"
            className="hover:text-blue-700 transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            to="/favorites"
            className="hover:text-blue-700 transition-colors duration-200"
          >
            My Favorites
          </Link>
        </nav>
      </div>
    </header>
  );
}
