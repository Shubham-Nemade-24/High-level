import { Calendar, User, Weight } from "lucide-react";
import { Link } from "react-router";

export function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <Calendar className="w-12 h-12 text-gray-700" />
        <div className="w-40 h-10 bg-gray-600 rounded"></div>
      </div>

      {/* Filter Bar */}
      <div className="flex gap-4 items-center justify-center mb-8">
        <User className="w-8 h-8 text-gray-700" />
        <Weight className="w-8 h-8 text-gray-700" />
        <div className="w-36 h-8 bg-gray-600 rounded"></div>
        <div className="w-36 h-8 bg-gray-600 rounded"></div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-6 justify-center mb-12">
        <div className="w-44 h-10 bg-gray-600 rounded"></div>
        <div className="w-44 h-10 bg-gray-600 rounded"></div>
        <div className="w-44 h-10 bg-gray-600 rounded"></div>
      </div>

      {/* Charts Grid - 3 Columns, 2 Rows */}
      <div className="grid grid-cols-3 gap-6 max-w-7xl mx-auto mb-8">
        {/* Row 1 - Donut Charts */}
        <div className="bg-gray-300 rounded-lg p-8 flex items-center justify-center h-56">
          <div className="w-32 h-32 rounded-full border-[16px] border-gray-700 border-t-transparent"></div>
        </div>
        <div className="bg-gray-300 rounded-lg p-8 flex items-center justify-center h-56">
          <div className="w-32 h-32 rounded-full border-[16px] border-gray-700 border-t-transparent"></div>
        </div>
        <div className="bg-gray-300 rounded-lg p-8 flex items-center justify-center h-56">
          <div className="w-32 h-32 rounded-full border-[16px] border-gray-700 border-t-transparent"></div>
        </div>

        {/* Row 2 - Bar Charts and Badges */}
        <div className="bg-gray-300 rounded-lg p-8 flex items-end justify-center gap-3 h-56">
          <div className="w-12 h-32 bg-gray-700 rounded"></div>
          <div className="w-12 h-24 bg-gray-700 rounded"></div>
          <div className="w-12 h-28 bg-gray-700 rounded"></div>
          <div className="w-12 h-20 bg-gray-700 rounded"></div>
        </div>
        <div className="bg-gray-300 rounded-lg p-8 flex items-end justify-center gap-3 h-56">
          <div className="w-12 h-36 bg-gray-700 rounded"></div>
          <div className="w-12 h-28 bg-gray-700 rounded"></div>
          <div className="w-12 h-24 bg-gray-700 rounded"></div>
          <div className="w-12 h-20 bg-gray-700 rounded"></div>
        </div>
        <div className="bg-gray-300 rounded-lg p-8 flex items-center justify-center gap-6 h-56">
          <div className="flex flex-col items-center gap-3">
            <div className="w-20 h-20 rounded-full border-4 border-gray-700 flex items-center justify-center">
              <div className="text-2xl text-gray-700">★</div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-20 h-20 rounded-full border-4 border-gray-700 flex items-center justify-center">
              <div className="text-2xl text-gray-700">✕</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="max-w-7xl mx-auto mt-8 flex gap-4 justify-center">
        <Link to="/contact" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Contact
        </Link>
        <Link to="/recipes" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Recipes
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
