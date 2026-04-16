import { Outlet, Link, useLocation } from "react-router";
import { Home, Search, FileText, Calendar } from "lucide-react";

export function Root() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="font-bold text-xl text-gray-900">SkillShare</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link 
                to="/discover" 
                className={`text-sm font-medium transition-colors ${
                  isActive("/discover") ? "text-purple-600" : "text-gray-700 hover:text-purple-600"
                }`}
              >
                Discover
              </Link>
              <Link 
                to="/my-bookings" 
                className={`text-sm font-medium transition-colors ${
                  isActive("/my-bookings") ? "text-purple-600" : "text-gray-700 hover:text-purple-600"
                }`}
              >
                My Bookings
              </Link>
              <Link 
                to="/ux-process" 
                className={`text-sm font-medium transition-colors ${
                  isActive("/ux-process") ? "text-purple-600" : "text-gray-700 hover:text-purple-600"
                }`}
              >
                UX Process
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t z-50">
        <div className="flex justify-around items-center h-16">
          <Link 
            to="/" 
            className={`flex flex-col items-center gap-1 px-4 py-2 ${
              isActive("/") ? "text-purple-600" : "text-gray-600"
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-xs">Home</span>
          </Link>
          <Link 
            to="/discover" 
            className={`flex flex-col items-center gap-1 px-4 py-2 ${
              isActive("/discover") || location.pathname.startsWith("/workshop") ? "text-purple-600" : "text-gray-600"
            }`}
          >
            <Search className="w-5 h-5" />
            <span className="text-xs">Discover</span>
          </Link>
          <Link 
            to="/my-bookings" 
            className={`flex flex-col items-center gap-1 px-4 py-2 ${
              isActive("/my-bookings") ? "text-purple-600" : "text-gray-600"
            }`}
          >
            <Calendar className="w-5 h-5" />
            <span className="text-xs">Bookings</span>
          </Link>
          <Link 
            to="/ux-process" 
            className={`flex flex-col items-center gap-1 px-4 py-2 ${
              isActive("/ux-process") ? "text-purple-600" : "text-gray-600"
            }`}
          >
            <FileText className="w-5 h-5" />
            <span className="text-xs">UX</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
