import { Link } from "react-router";

export function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      {/* Login Card - Mobile Centered */}
      <div className="w-full max-w-md bg-gray-300 rounded-2xl p-8">
        {/* Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="w-40 h-10 bg-gray-600 rounded-lg"></div>
        </div>

        {/* Form Fields */}
        <div className="space-y-6 mb-8">
          {/* Email Field */}
          <div>
            <div className="w-20 h-4 bg-gray-600 rounded mb-2"></div>
            <div className="w-full h-12 bg-white rounded-lg"></div>
          </div>

          {/* Password Field */}
          <div>
            <div className="w-24 h-4 bg-gray-600 rounded mb-2"></div>
            <div className="w-full h-12 bg-white rounded-lg"></div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-white rounded border-2 border-gray-600"></div>
              <div className="w-24 h-3 bg-gray-600 rounded"></div>
            </div>
            <div className="w-32 h-3 bg-gray-600 rounded"></div>
          </div>
        </div>

        {/* Login Button */}
        <div className="w-full h-14 bg-gray-700 rounded-lg mb-6"></div>

        {/* Additional Links */}
        <div className="flex justify-center gap-4">
          <Link to="/" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 text-sm">
            Dashboard
          </Link>
          <Link to="/recipes" className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 text-sm">
            Recipes
          </Link>
        </div>
      </div>
    </div>
  );
}
