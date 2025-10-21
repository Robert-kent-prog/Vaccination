import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit3,
  Save,
  X,
  Shield,
  Baby,
  Syringe,
  Bell,
  Globe,
  LogOut,
  Heart,
} from "lucide-react";
import type {
  User as UserType,
  Child,
  ProfileUpdateData,
  UserPreferences,
} from "../../types";

interface ProfileProps {
  user: UserType;
  children?: Child[];
  onUpdateProfile: (updatedData: ProfileUpdateData) => Promise<void>;
  onUpdatePreferences: (preferences: UserPreferences) => Promise<void>;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({
  user,
  children = [],
  onUpdateProfile,
  onUpdatePreferences,
  onLogout,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "profile" | "preferences" | "children"
  >("profile");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone || "",
    location: user.location || "",
  });

  const [preferences, setPreferences] = useState(user.preferences);
  //   const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  //   const [showNewPassword, setShowNewPassword] = useState(false);
  //   const [passwordData, setPasswordData] = useState({
  //     currentPassword: "",
  //     newPassword: "",
  //     confirmPassword: "",
  //   });

  const handleSaveProfile = async () => {
    setIsLoading(true);
    try {
      await onUpdateProfile(formData);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update profile:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSavePreferences = async () => {
    setIsLoading(true);
    try {
      await onUpdatePreferences(preferences);
    } catch (error) {
      console.error("Failed to update preferences:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone || "",
      location: user.location || "",
    });
    setIsEditing(false);
  };

  const getRoleBadgeColor = (role: UserType["role"]) => {
    switch (role) {
      case "mother":
        return "bg-pink-100 text-pink-800";
      case "chw":
        return "bg-green-100 text-green-800";
      case "clinic_staff":
        return "bg-blue-100 text-blue-800";
      case "admin":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getRoleDisplayName = (role: UserType["role"]) => {
    switch (role) {
      case "mother":
        return "Mother/Parent";
      case "chw":
        return "Community Health Worker";
      case "clinic_staff":
        return "Clinic Staff";
      case "admin":
        return "System Administrator";
      default:
        return role;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <User className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
          <div className="flex items-center justify-center space-x-4">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleBadgeColor(
                user.role
              )}`}
            >
              {getRoleDisplayName(user.role)}
            </span>
            <span className="text-sm text-gray-500">
              Member since {new Date(user.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all ${
                    activeTab === "profile"
                      ? "bg-teal-50 text-teal-700 border border-teal-200"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <User className="w-5 h-5" />
                  <span className="font-medium">Profile Information</span>
                </button>

                {user.role === "mother" && (
                  <button
                    onClick={() => setActiveTab("children")}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all ${
                      activeTab === "children"
                        ? "bg-teal-50 text-teal-700 border border-teal-200"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <Baby className="w-5 h-5" />
                    <span className="font-medium">My Children</span>
                    {children.length > 0 && (
                      <span className="ml-auto bg-teal-500 text-white text-xs px-2 py-1 rounded-full">
                        {children.length}
                      </span>
                    )}
                  </button>
                )}

                <button
                  onClick={() => setActiveTab("preferences")}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all ${
                    activeTab === "preferences"
                      ? "bg-teal-50 text-teal-700 border border-teal-200"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Bell className="w-5 h-5" />
                  <span className="font-medium">Preferences</span>
                </button>

                <button
                  onClick={onLogout}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left text-red-600 hover:bg-red-50 transition-all"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Sign Out</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Profile Information Tab */}
            {activeTab === "profile" && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    Profile Information
                  </h2>
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center space-x-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Edit Profile</span>
                    </button>
                  ) : (
                    <div className="flex space-x-3">
                      <button
                        onClick={handleCancelEdit}
                        className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        <span>Cancel</span>
                      </button>
                      <button
                        onClick={handleSaveProfile}
                        disabled={isLoading}
                        className="flex items-center space-x-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors disabled:opacity-50"
                      >
                        <Save className="w-4 h-4" />
                        <span>{isLoading ? "Saving..." : "Save Changes"}</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <User className="inline w-4 h-4 mr-2" />
                      Full Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    ) : (
                      <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                        {user.name}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Mail className="inline w-4 h-4 mr-2" />
                      Email Address
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    ) : (
                      <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                        {user.email}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Phone className="inline w-4 h-4 mr-2" />
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="+254 700 000000"
                      />
                    ) : (
                      <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                        {user.phone || "Not provided"}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <MapPin className="inline w-4 h-4 mr-2" />
                      Location
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="Your location"
                      />
                    ) : (
                      <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                        {user.location || "Not provided"}
                      </div>
                    )}
                  </div>
                </div>

                {/* Additional Info */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-200">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Calendar className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="text-sm text-gray-600">Member Since</div>
                    <div className="font-semibold text-gray-900">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Shield className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="text-sm text-gray-600">Account Status</div>
                    <div className="font-semibold text-green-600">Active</div>
                  </div>

                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Syringe className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="text-sm text-gray-600">Role</div>
                    <div className="font-semibold text-gray-900">
                      {getRoleDisplayName(user.role)}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Children Tab - Only for Mothers */}
            {activeTab === "children" && user.role === "mother" && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    My Children
                  </h2>
                  <span className="text-sm text-gray-500">
                    {children.length} child{children.length !== 1 ? "ren" : ""}{" "}
                    registered
                  </span>
                </div>

                {children.length === 0 ? (
                  <div className="text-center py-12">
                    <Baby className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No Children Added
                    </h3>
                    <p className="text-gray-500 mb-6">
                      You haven't added any children to your profile yet.
                    </p>
                    <button className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">
                      Add First Child
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {children.map((child, index) => (
                      <div
                        key={index}
                        className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-xl p-6 border border-teal-100"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-gray-900 text-lg">
                              {child.name}
                            </h3>
                            <p className="text-sm text-gray-600 capitalize">
                              {child.gender}
                            </p>
                          </div>
                          <Heart className="w-5 h-5 text-pink-500" />
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-gray-600">
                            <Calendar className="w-4 h-4 mr-2" />
                            Born{" "}
                            {new Date(child.dateOfBirth).toLocaleDateString()}
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <Syringe className="w-4 h-4 mr-2" />
                            Vaccination schedule active
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-teal-200">
                          <div className="text-xs text-gray-500">Age</div>
                          <div className="font-semibold text-gray-900">
                            {Math.floor(
                              (new Date().getTime() -
                                new Date(child.dateOfBirth).getTime()) /
                                (365.25 * 24 * 60 * 60 * 1000)
                            )}{" "}
                            years old
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === "preferences" && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Preferences & Settings
                </h2>

                <div className="space-y-8">
                  {/* Notification Preferences */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Notification Preferences
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900">
                            Vaccination Reminders
                          </div>
                          <div className="text-sm text-gray-500">
                            Get notified about upcoming vaccinations
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={preferences.notifications}
                            onChange={(e) =>
                              setPreferences({
                                ...preferences,
                                notifications: e.target.checked,
                              })
                            }
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-teal-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900">
                            Voice Assistance
                          </div>
                          <div className="text-sm text-gray-500">
                            Enable voice guidance for the app
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={preferences.voiceAssist}
                            onChange={(e) =>
                              setPreferences({
                                ...preferences,
                                voiceAssist: e.target.checked,
                              })
                            }
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-teal-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Display Preferences */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Display Preferences
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Globe className="inline w-4 h-4 mr-2" />
                          Language
                        </label>
                        <select
                          value={preferences.language}
                          onChange={(e) =>
                            setPreferences({
                              ...preferences,
                              language: e.target.value as "en" | "sw",
                            })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        >
                          <option value="en">English</option>
                          <option value="sw">Kiswahili</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Font Size
                        </label>
                        <select
                          value={preferences.fontSize}
                          onChange={(e) =>
                            setPreferences({
                              ...preferences,
                              fontSize: e.target.value as
                                | "small"
                                | "medium"
                                | "large",
                            })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        >
                          <option value="small">Small</option>
                          <option value="medium">Medium</option>
                          <option value="large">Large</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Save Preferences Button */}
                  <div className="flex justify-end pt-6 border-t border-gray-200">
                    <button
                      onClick={handleSavePreferences}
                      disabled={isLoading}
                      className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors disabled:opacity-50"
                    >
                      {isLoading ? "Saving..." : "Save Preferences"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
