import React from "react";
import {
  LayoutDashboard,
  Users,
  Baby,
  Syringe,
  // BarChart3,
  Bell,
  Settings,
  LogOut,
  UserCheck,
  Calendar,
  // MapPin,
  FileText,
  Menu,
  X,
} from "lucide-react";
import type { User } from "../../types";

interface SidebarProps {
  user: User;
  currentView: string;
  onViewChange: (view: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  user,
  currentView,
  onViewChange,
  onLogout,
}) => {
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  const getMenuItems = () => {
    const commonItems = [
      { id: "notifications", label: "Notifications", icon: Bell },
    ];

    const roleSpecificItems = {
      admin: [
        { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
        { id: "users", label: "User Management", icon: Users },
        { id: "children", label: "All Children", icon: Baby },
        { id: "mothers", label: "Mothers/Parents", icon: UserCheck },
        { id: "vaccinations", label: "Vaccinations", icon: Syringe },
        // { id: 'analytics', label: 'Analytics', icon: BarChart3 },
        { id: "reports", label: "Reports", icon: FileText },
        { id: "settings", label: "System Settings", icon: Settings },
      ],
      chw: [
        { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
        { id: "my-children", label: "My Children", icon: Baby },
        { id: "mothers", label: "Mothers/Parents", icon: UserCheck },
        { id: "vaccinations", label: "Record Vaccination", icon: Syringe },
        { id: "schedule", label: "Schedule", icon: Calendar },
        // { id: "map", label: "Coverage Map", icon: MapPin },
      ],
      mother: [
        { id: "my-children", label: "My Children", icon: Baby },
        { id: "schedule", label: "Vaccination Schedule", icon: Calendar },
        { id: "profile", label: "Profile", icon: Settings },
      ],
      clinic_staff: [
        { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
        { id: "clinic-children", label: "Clinic Children", icon: Baby },
        { id: "mothers", label: "Mothers/Parents", icon: UserCheck },
        { id: "vaccinations", label: "Record Vaccination", icon: Syringe },
        { id: "reports", label: "Clinic Reports", icon: FileText },
      ],
    };

    return [...commonItems, ...roleSpecificItems[user.role]];
  };

  const menuItems = getMenuItems();

  // Close mobile sidebar when a menu item is clicked
  const handleViewChange = (view: string) => {
    onViewChange(view);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 bg-white border border-gray-200 rounded-lg shadow-md"
        >
          {isMobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`
        lg:sticky lg:top-0 lg:h-screen
        fixed top-0 left-0 h-full z-40
        transition-transform duration-300 ease-in-out
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-full overflow-y-auto">
          {/* Header */}
          <div className="p-6 border-b border-gray-200 flex-shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                <Syringe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">VaxTracker</h1>
                <p className="text-sm text-gray-500 capitalize">
                  {user.role} Portal
                </p>
              </div>
            </div>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-gray-100 flex-shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-gray-700">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user.name}
                </p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => handleViewChange(item.id)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-teal-50 text-teal-700 border-r-2 border-teal-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <Icon
                    className={`mr-3 h-5 w-5 ${
                      isActive ? "text-teal-500" : "text-gray-400"
                    }`}
                  />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-200 flex-shrink-0">
            <button
              onClick={onLogout}
              className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors"
            >
              <LogOut className="mr-3 h-5 w-5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Mobile Overlay */}
        {isMobileOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
            onClick={() => setIsMobileOpen(false)}
          />
        )}
      </div>
    </>
  );
};

export default Sidebar;
