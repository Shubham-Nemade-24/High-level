import { Link } from "react-router";

export function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <div className="flex flex-col items-center mb-12">
        <div className="w-full max-w-2xl h-12 bg-gray-600 rounded mb-4"></div>
        <div className="w-96 h-10 bg-gray-500 rounded"></div>
      </div>

      {/* Form Container */}
      <div className="max-w-4xl mx-auto bg-gray-300 rounded-2xl p-12">
        {/* Form Grid - 2 Columns */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-8 mb-8">
          {/* Row 1 */}
          <div>
            <div className="w-32 h-4 bg-gray-600 rounded mb-3"></div>
            <div className="w-full h-10 bg-white rounded"></div>
          </div>
          <div>
            <div className="w-32 h-4 bg-gray-600 rounded mb-3"></div>
            <div className="w-full h-10 bg-white rounded"></div>
          </div>

          {/* Row 2 */}
          <div>
            <div className="w-32 h-4 bg-gray-600 rounded mb-3"></div>
            <div className="w-full h-10 bg-white rounded"></div>
          </div>
          <div>
            <div className="w-32 h-4 bg-gray-600 rounded mb-3"></div>
            <div className="w-full h-10 bg-white rounded"></div>
          </div>

          {/* Row 3 */}
          <div>
            <div className="w-32 h-4 bg-gray-600 rounded mb-3"></div>
            <div className="w-full h-10 bg-white rounded"></div>
          </div>
          <div>
            <div className="w-32 h-4 bg-gray-600 rounded mb-3"></div>
            <div className="w-full h-10 bg-white rounded"></div>
          </div>
        </div>

        {/* Message Field - Full Width */}
        <div className="mb-8">
          <div className="w-32 h-4 bg-gray-600 rounded mb-3"></div>
          <div className="w-full h-24 bg-white rounded"></div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center">
          <div className="w-80 h-14 bg-gray-700 rounded-lg"></div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="max-w-4xl mx-auto mt-8 flex gap-4 justify-center">
        <Link to="/" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          Dashboard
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
