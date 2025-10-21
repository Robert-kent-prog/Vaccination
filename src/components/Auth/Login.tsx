/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from "react";
import { Syringe, Eye, EyeOff, Shield } from "lucide-react";
import type { User } from "../../types";

interface LoginProps {
  onLogin: (
    email: string,
    password: string,
    role: User["role"]
  ) => Promise<void>;
  isLoading: boolean;
  onSwitchToSignup?: () => void; // ✅ Make it optional
}

const Login: React.FC<LoginProps> = ({
  onLogin,
  isLoading,
  onSwitchToSignup,
}) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "chw" as User["role"],
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const roleOptions = [
    {
      value: "admin",
      label: "System Administrator",
      description: "Full system access and management",
    },
    {
      value: "chw",
      label: "Community Health Worker",
      description: "Field operations and data collection",
    },
    {
      value: "mother",
      label: "Mother/Parent",
      description: "View child records and schedules",
    },
    {
      value: "clinic_staff",
      label: "Clinic Staff",
      description: "Clinic-level data management",
    },
  ];

  // ✅ Safe handler for signup button
  const handleCreateAccount = () => {
    console.log("✅ Create Account button CLICKED");
    if (onSwitchToSignup) {
      onSwitchToSignup();
    } else {
      console.warn("⚠️ Signup functionality not available");
      // Show user-friendly message
      alert(
        "Sign up functionality is currently being updated. Please check back soon or use the demo credentials to login."
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Basic validation
    const newErrors: { [key: string]: string } = {};
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (!formData.role) newErrors.role = "Please select a role";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await onLogin(formData.email, formData.password, formData.role);
    } catch (error) {
      setErrors({ general: "Login failed. Please try again." });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-600 to-blue-600 px-8 py-8 text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <Syringe className="w-8 h-8 text-teal-600" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">VaxTracker</h1>
          <p className="text-teal-100">
            Community Vaccination Management System
          </p>
        </div>

        {/* Login Form */}
        <div className="px-8 py-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {errors.general && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{errors.general}</p>
              </div>
            )}

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                <Shield className="inline w-4 h-4 mr-2" />
                Select Your Role
              </label>
              <div className="space-y-2">
                {roleOptions.map((option) => (
                  <label
                    key={option.value}
                    className="flex items-start space-x-3 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="role"
                      value={option.value}
                      checked={formData.role === option.value}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          role: e.target.value as User["role"],
                        })
                      }
                      className="mt-1 w-4 h-4 text-teal-600 focus:ring-teal-500 border-gray-300"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">
                        {option.label}
                      </div>
                      <div className="text-xs text-gray-500">
                        {option.description}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
              {errors.role && (
                <p className="text-sm text-red-600 mt-1">{errors.role}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors ${
                  errors.email ? "border-red-300 bg-red-50" : "border-gray-300"
                }`}
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="text-sm text-red-600 mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors ${
                    errors.password
                      ? "border-red-300 bg-red-50"
                      : "border-gray-300"
                  }`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-red-600 mt-1">{errors.password}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-teal-600 to-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:from-teal-700 hover:to-blue-700 focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          {/* Sign Up Link Section */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{" "}
                <button
                  onClick={handleCreateAccount}
                  className="text-teal-600 hover:text-teal-700 font-medium underline transition-colors duration-200"
                >
                  Create New Account
                </button>
              </p>
            </div>
          </div>

          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">
              Secure access to vaccination records and management tools
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
