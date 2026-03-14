import { Clock, Star } from "lucide-react";
import { Link } from "react-router";

export function RecipesPage() {
  const recipes = Array.from({ length: 8 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <div className="flex flex-col items-center mb-12">
        <div className="w-[480px] h-12 bg-gray-600 rounded mb-4"></div>
        <div className="w-80 h-10 bg-gray-500 rounded"></div>
      </div>

      {/* Recipe Cards Grid - 4 Columns, 2 Rows */}
      <div className="grid grid-cols-4 gap-6 max-w-7xl mx-auto">
        {recipes.map((recipe) => (
          <Link 
            key={recipe} 
            to={`/recipe/${recipe}`}
            className="bg-gray-300 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Image Placeholder */}
            <div className="h-40 bg-gray-400 flex items-center justify-center">
              <div className="w-20 h-20">
                <div className="w-0 h-0 border-l-[40px] border-l-transparent border-r-[40px] border-r-transparent border-b-[60px] border-b-white"></div>
              </div>
              <div className="w-6 h-6 rounded-full bg-white absolute mt-[-40px] ml-[60px]"></div>
            </div>

            {/* Content */}
            <div className="p-4">
              {/* Title lines */}
              <div className="w-28 h-3 bg-gray-600 rounded mb-2"></div>
              <div className="w-20 h-3 bg-gray-600 rounded mb-4"></div>

              {/* Meta Info */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-gray-700" />
                  <div className="w-8 h-2 bg-gray-500 rounded"></div>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-gray-700" />
                  <div className="w-8 h-2 bg-gray-500 rounded"></div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex gap-2 mb-4">
                <div className="w-16 h-6 bg-gray-500 rounded-full"></div>
                <div className="w-16 h-6 bg-gray-500 rounded-full"></div>
                <div className="w-16 h-6 bg-gray-500 rounded-full"></div>
              </div>

              {/* Button */}
              <div className="w-full h-10 bg-gray-700 rounded-lg"></div>
            </div>
          </Link>
        ))}
      </div>

      {/* Navigation Links */}
      <div className="max-w-7xl mx-auto mt-12 flex gap-4 justify-center">
        <Link to="/" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Dashboard
        </Link>
        <Link to="/contact" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Contact
        </Link>
        <Link to="/search" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Search
        </Link>
        <Link to="/login" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Login
        </Link>
      </div>
    </div>
  );
}
