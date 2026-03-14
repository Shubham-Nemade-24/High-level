import { Link } from "react-router";

export function RecipeDetailPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header Navigation */}
      <div className="bg-white border-b border-gray-300 px-8 py-4">
        <div className="flex items-center gap-8">
          <div className="w-32 h-10 bg-gray-300 rounded"></div>
          <div className="flex gap-6">
            <div className="w-20 h-6 bg-gray-600 rounded"></div>
            <div className="w-20 h-6 bg-gray-600 rounded"></div>
            <div className="w-20 h-6 bg-gray-600 rounded"></div>
          </div>
          <div className="ml-auto flex gap-4">
            <div className="w-24 h-8 bg-gray-600 rounded-full"></div>
            <div className="w-24 h-8 bg-gray-600 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex">
        {/* Sidebar */}
        <div className="w-96 bg-white border-r border-gray-300 p-8">
          {/* Filter Sections */}
          <div className="space-y-6">
            <div className="w-72 h-8 bg-gray-600 rounded"></div>
            <div className="w-60 h-8 bg-gray-600 rounded"></div>
            <div className="w-80 h-8 bg-gray-600 rounded"></div>
            <div className="w-96 h-8 bg-gray-600 rounded"></div>
          </div>

          {/* Details Section */}
          <div className="mt-16 space-y-4">
            <div className="w-56 h-6 bg-gray-700 rounded"></div>
            <div className="w-64 h-6 bg-gray-700 rounded"></div>
            <div className="w-44 h-6 bg-gray-700 rounded"></div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-12">
          {/* Large Image Placeholder */}
          <div className="bg-gray-300 rounded-2xl h-[600px] flex items-center justify-center">
            <div className="w-64 h-64">
              <div className="w-0 h-0 border-l-[128px] border-l-transparent border-r-[128px] border-r-transparent border-b-[180px] border-b-white"></div>
            </div>
            <div className="w-20 h-20 rounded-full bg-white absolute mt-[-120px] ml-[200px]"></div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="px-8 py-6 flex gap-4 justify-center bg-white border-t border-gray-300">
        <Link to="/" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Dashboard
        </Link>
        <Link to="/recipes" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Recipes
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
