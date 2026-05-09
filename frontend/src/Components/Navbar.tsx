import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LogOut,
  User,
  Store,
  LayoutDashboard,
  Star,
  Shield,
} from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getNavLinks = () => {
    if (!user) return [];

    const links = [];

    // Common links for all users
    links.push({ to: "/stores", icon: Store, label: "Browse Stores" });

    // Role-specific links
    if (user.role === "SYSTEM_ADMIN") {
      links.push({ to: "/admin", icon: Shield, label: "Admin Panel" });
    } else if (user.role === "STORE_OWNER") {
      links.push({
        to: "/owner",
        icon: LayoutDashboard,
        label: "My Dashboard",
      });
    }

    return links;
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl group-hover:scale-110 transition-transform">
              <Star className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              RateMaster
            </span>
          </Link>

          {user ? (
            <div className="flex items-center gap-6">
              {/* Desktop Navigation Links */}
              <div className="hidden md:flex items-center gap-4">
                {getNavLinks().map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium px-3 py-2 rounded-lg hover:bg-blue-50"
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* User Menu */}
              <div className="flex items-center gap-4">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-purple-50 px-3 py-2 rounded-xl hover:shadow-md transition-all"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-semibold text-gray-800">
                      {user.name.split(" ")[0]}
                    </p>
                    <p className="text-xs text-gray-500">
                      {user.role.replace("_", " ")}
                    </p>
                  </div>
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors px-3 py-2 rounded-xl hover:bg-red-50"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="hidden md:inline">Logout</span>
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="btn-primary">
              Get Started
            </Link>
          )}
        </div>

        {/* Mobile Navigation */}
        {user && (
          <div className="md:hidden flex items-center justify-around py-2 border-t border-gray-100 mt-2">
            {getNavLinks().map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex flex-col items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors py-1"
              >
                <link.icon className="h-5 w-5" />
                <span className="text-xs">{link.label}</span>
              </Link>
            ))}
            <Link
              to="/profile"
              className="flex flex-col items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors py-1"
            >
              <User className="h-5 w-5" />
              <span className="text-xs">Profile</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
