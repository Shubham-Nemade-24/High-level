import { Link } from "react-router";

export function SearchPage() {
  const items = Array.from({ length: 3 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Category Filter Buttons */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="h-10 bg-gray-600 rounded"></div>
          <div className="h-10 bg-gray-600 rounded"></div>
          <div className="h-10 bg-gray-600 rounded"></div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-6xl mx-auto mb-12">
        <div className="w-full max-w-md h-12 bg-gray-300 rounded-full"></div>
      </div>

      {/* Section Title */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="w-60 h-8 bg-gray-600 rounded"></div>
      </div>

      {/* Horizontal Cards */}
      <div className="max-w-6xl mx-auto space-y-6">
        {items.map((item) => (
          <div key={item} className="bg-gray-300 rounded-xl overflow-hidden flex h-48">
            {/* Image Section */}
            <div className="w-80 bg-gray-400 flex items-center justify-center flex-shrink-0">
              <div className="w-24 h-24">
                <div className="w-0 h-0 border-l-[48px] border-l-transparent border-r-[48px] border-r-transparent border-b-[72px] border-b-white"></div>
              </div>
              <div className="w-8 h-8 rounded-full bg-white absolute mt-[-48px] ml-[72px]"></div>
            </div>

            {/* Content Section */}
            <div className="flex-1 p-6 flex flex-col justify-center">
              <div className="space-y-3 mb-6">
                <div className="w-48 h-4 bg-gray-600 rounded"></div>
                <div className="w-40 h-4 bg-gray-600 rounded"></div>
                <div className="w-64 h-4 bg-gray-600 rounded"></div>
                <div className="w-56 h-4 bg-gray-600 rounded"></div>
                <div className="w-44 h-4 bg-gray-600 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Links */}
      <div className="max-w-6xl mx-auto mt-12 flex gap-4 justify-center">
        <Link to="/" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Dashboard
        </Link>
        <Link to="/contact" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Contact
        </Link>
        <Link to="/recipes" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Recipes
        </Link>
        <Link to="/login" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Login
        </Link>
      </div>
    </div>
  );
}
