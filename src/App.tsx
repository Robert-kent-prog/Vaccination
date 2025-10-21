import React from "react";
import { useAuthProvider, AuthContext } from "./hooks/useAuth";
import { useData } from "./hooks/useData";
import { useNotifications } from "./hooks/useNotifications";
import AuthPage from "./components/Auth/AuthPage";
import Sidebar from "./components/Layout/Sidebar";
import Header from "./components/Layout/Header";
import DashboardStats from "./components/Dashboard/DashboardStats";
import VaccineCoverageChart from "./components/Dashboard/VaccineCoverageChart";
// import GeospatialMap from "./components/Maps/GeospatialMap";
import EmergencyAlerts from "./components/Emergency/EmergencyAlerts";
import AdvancedAnalytics from "./components/Analytics/AdvancedAnalytics";
import OfflineIndicator from "./components/Offline/OfflineIndicator";
import AccessibilityControls from "./components/Accessibility/AccessibilityControls";
import ChildCard from "./components/Children/ChildCard";
import ChildRegistrationForm from "./components/Children/ChildRegistrationForm";
import VaccinationForm from "./components/Vaccinations/VaccinationForm";
import Profile from "./components/Profile/profile";
import {
  Plus,
  Users,
  Baby,
  FileText,
  BarChart3,
  MapPin,
  AlertTriangle,
} from "lucide-react";
import type {
  EmergencyAlert,
  CHWPerformance,
  ProfileUpdateData,
  UserPreferences,
} from "./types";

function AppContent() {
  const auth = useAuthProvider();
  const data = useData();
  const notifications = useNotifications(auth.user?.id || "");
  const [currentView, setCurrentView] = React.useState("dashboard");
  const [showRegistrationForm, setShowRegistrationForm] = React.useState(false);
  const [showVaccinationForm, setShowVaccinationForm] = React.useState(false);
  const [emergencyAlerts, setEmergencyAlerts] = React.useState<
    EmergencyAlert[]
  >([]);

  // Mock CHW Performance data
  const mockCHWPerformance: CHWPerformance[] = [
    {
      chwId: "chw_1",
      chwName: "Faith CHW",
      assignedChildren: 23,
      vaccinationsThisWeek: 8,
      vaccinationsThisMonth: 32,
      complianceRate: 88,
      followUpSuccess: 92,
      averageResponseTime: 2.4,
      coverageArea: ["District A", "District B"],
      lastActive: new Date().toISOString(),
      rating: 4.8,
      badges: ["Top Performer", "Community Champion"],
    },
    {
      chwId: "chw_2",
      chwName: "John CHW",
      assignedChildren: 18,
      vaccinationsThisWeek: 6,
      vaccinationsThisMonth: 24,
      complianceRate: 82,
      followUpSuccess: 85,
      averageResponseTime: 3.1,
      coverageArea: ["District C"],
      lastActive: new Date().toISOString(),
      rating: 4.5,
      badges: ["Reliable Worker"],
    },
  ];

  // Mock function for updating profile
  const handleUpdateProfile = async (updatedData: ProfileUpdateData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Updating profile:", updatedData);
    // In a real app, this would update the user data in your backend
  };

  // Mock function for updating preferences
  const handleUpdatePreferences = async (preferences: UserPreferences) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Updating preferences:", preferences);
    // In a real app, this would update preferences in your backend
  };

  if (auth.isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading VaxTracker...</p>
        </div>
      </div>
    );
  }

  if (!auth.user) {
    return (
      <AuthPage
        onLogin={auth.login}
        onSignUp={auth.signUp}
        isLoading={auth.isLoading}
      />
    );
  }

  const dashboardStats = data.getDashboardStats();

  const renderMainContent = () => {
    if (showRegistrationForm) {
      return (
        <ChildRegistrationForm
          mothers={data.mothers}
          onSubmit={(childData) => {
            data.addChild(childData);
            setShowRegistrationForm(false);
          }}
          onCancel={() => setShowRegistrationForm(false)}
        />
      );
    }

    if (showVaccinationForm) {
      return (
        <VaccinationForm
          children={data.children}
          schedule={data.schedule}
          currentUser={auth.user!.id}
          onSubmit={(vaccinationData) => {
            data.addVaccination(vaccinationData);
            setShowVaccinationForm(false);
          }}
          onCancel={() => setShowVaccinationForm(false)}
        />
      );
    }

    // Add Profile view case
    if (currentView === "profile") {
      return (
        <Profile
          user={auth.user!}
          children={data.children.filter(
            (child) =>
              auth.user?.role === "mother" || child.motherId === auth.user?.id
          )}
          onUpdateProfile={handleUpdateProfile}
          onUpdatePreferences={handleUpdatePreferences}
          onLogout={auth.logout}
        />
      );
    }

    switch (currentView) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600">Welcome back, {auth.user!.name}</p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowRegistrationForm(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Child</span>
                </button>
                <button
                  onClick={() => setShowVaccinationForm(true)}
                  className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Record Vaccination</span>
                </button>
              </div>
            </div>

            <DashboardStats stats={dashboardStats} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <VaccineCoverageChart data={dashboardStats.coverageByVaccine} />
              </div>

              {/* <div className="lg:col-span-2">
                <GeospatialMap
                  children={data.children}
                  vaccinations={data.vaccinations}
                />
              </div> */}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <BarChart3 className="w-5 h-5 text-teal-600" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    Quick Stats
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Fully Immunized Rate
                    </span>
                    <span className="font-semibold text-green-600">
                      {(
                        (dashboardStats.fullyImmunized /
                          Math.max(1, dashboardStats.totalChildren)) *
                        100
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Average Compliance
                    </span>
                    <span className="font-semibold text-teal-600">
                      {dashboardStats.complianceRate}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Children at Risk
                    </span>
                    <span className="font-semibold text-red-600">
                      {
                        data.children.filter(
                          (c) =>
                            data.getComplianceMetrics(c.id).riskLevel === "high"
                        ).length
                      }
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2">
                <EmergencyAlerts
                  user={auth.user!}
                  alerts={emergencyAlerts}
                  onCreateAlert={(alert) => {
                    const newAlert: EmergencyAlert = {
                      ...alert,
                      id: `alert_${Date.now()}`,
                      createdAt: new Date().toISOString(),
                      acknowledged: [],
                    };
                    setEmergencyAlerts((prev) => [newAlert, ...prev]);
                  }}
                  onAcknowledgeAlert={(alertId) => {
                    setEmergencyAlerts((prev) =>
                      prev.map((alert) =>
                        alert.id === alertId
                          ? {
                              ...alert,
                              acknowledged: [
                                ...alert.acknowledged,
                                auth.user!.id, // Already using non-null assertion here
                              ],
                            }
                          : alert
                      )
                    );
                  }}
                  onDismissAlert={(alertId) => {
                    setEmergencyAlerts((prev) =>
                      prev.filter((alert) => alert.id !== alertId)
                    );
                  }}
                />
              </div>
            </div>
          </div>
        );

      case "children":
      case "my-children":
      case "clinic-children":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
                  <Baby className="w-6 h-6 text-teal-600" />
                  <span>Children</span>
                </h1>
                <p className="text-gray-600">
                  Manage registered children and their vaccination records
                </p>
              </div>
              <button
                onClick={() => setShowRegistrationForm(true)}
                className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Register Child</span>
              </button>
            </div>

            {data.children.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <Baby className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No Children Registered
                </h3>
                <p className="text-gray-500 mb-6">
                  Get started by registering your first child
                </p>
                <button
                  onClick={() => setShowRegistrationForm(true)}
                  className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                >
                  Register First Child
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.children.map((child) => (
                  <ChildCard
                    key={child.id}
                    child={child}
                    mother={data.mothers.find((m) => m.id === child.motherId)}
                    metrics={data.getComplianceMetrics(child.id)}
                    onClick={() => {
                      // Handle child details view
                      console.log("View child details:", child.id);
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        );

      case "mothers":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
                  <Users className="w-6 h-6 text-teal-600" />
                  <span>Mothers/Parents</span>
                </h1>
                <p className="text-gray-600">
                  Manage parent profiles and contact information
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">
                  Registered Parents
                </h3>
              </div>
              <div className="divide-y divide-gray-200">
                {data.mothers.map((mother) => (
                  <div key={mother.id} className="p-6 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">
                          {mother.name}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {mother.phone} • {mother.email}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {mother.address}
                        </p>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                            {mother.children.length}{" "}
                            {mother.children.length === 1
                              ? "child"
                              : "children"}
                          </span>
                          <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full capitalize">
                            {mother.preferredCommunication}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "vaccinations":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Vaccination Records
                </h1>
                <p className="text-gray-600">
                  View and record vaccination events
                </p>
              </div>
              <button
                onClick={() => setShowVaccinationForm(true)}
                className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Record Vaccination</span>
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">
                  Recent Vaccinations
                </h3>
              </div>
              <div className="divide-y divide-gray-200">
                {data.vaccinations.length === 0 ? (
                  <div className="p-12 text-center">
                    <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">
                      No vaccination records found
                    </p>
                  </div>
                ) : (
                  data.vaccinations.map((vaccination) => {
                    const child = data.children.find(
                      (c) => c.id === vaccination.childId
                    );
                    return (
                      <div
                        key={vaccination.id}
                        className="p-6 hover:bg-gray-50"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">
                              {vaccination.vaccineName}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {child?.name} • {vaccination.dateAdministered}
                            </p>
                            <p className="text-sm text-gray-500">
                              {vaccination.location}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            {vaccination.verified && (
                              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                                Verified
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        );

      case "analytics":
        return (
          <AdvancedAnalytics
            stats={dashboardStats}
            children={data.children}
            vaccinations={data.vaccinations}
            chwPerformance={mockCHWPerformance}
          />
        );

      case "map":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
                  <MapPin className="w-6 h-6 text-teal-600" />
                  <span>Geographic Coverage</span>
                </h1>
                <p className="text-gray-600">
                  Interactive map showing vaccination coverage and CHW
                  assignments
                </p>
              </div>
            </div>

            {/* <GeospatialMap
              children={data.children}
              vaccinations={data.vaccinations}
            /> */}
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
                  <AlertTriangle className="w-6 h-6 text-teal-600" />
                  <span>Notifications</span>
                </h1>
                <p className="text-gray-600">
                  Manage alerts, reminders, and emergency notifications
                </p>
              </div>
              <button
                onClick={() => notifications.markAllAsRead()}
                className="px-4 py-2 text-teal-600 bg-teal-50 rounded-lg hover:bg-teal-100 transition-colors"
              >
                Mark All Read
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                {notifications.notifications.length === 0 ? (
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                    <AlertTriangle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No Notifications
                    </h3>
                    <p className="text-gray-500">
                      You're all caught up! No new notifications at this time.
                    </p>
                  </div>
                ) : (
                  notifications.notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 ${
                        !notification.read ? "border-l-4 border-l-teal-500" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-semibold text-gray-900">
                              {notification.title}
                            </h4>
                            <span
                              className={`px-2 py-1 text-xs font-medium rounded-full ${
                                notification.priority === "urgent"
                                  ? "bg-red-100 text-red-800"
                                  : notification.priority === "high"
                                  ? "bg-orange-100 text-orange-800"
                                  : notification.priority === "medium"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {notification.priority}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-3">
                            {notification.message}
                          </p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>
                              {new Date(
                                notification.createdAt
                              ).toLocaleDateString()}
                            </span>
                            <span>•</span>
                            <span className="capitalize">
                              {notification.type}
                            </span>
                            <span>•</span>
                            <span>{notification.channels.join(", ")}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2 ml-4">
                          {!notification.read && (
                            <button
                              onClick={() =>
                                notifications.markAsRead(notification.id)
                              }
                              className="px-3 py-1 text-sm bg-teal-50 text-teal-600 rounded-lg hover:bg-teal-100 transition-colors"
                            >
                              Mark Read
                            </button>
                          )}
                          <button
                            onClick={() =>
                              notifications.deleteNotification(notification.id)
                            }
                            className="px-3 py-1 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Notification Summary
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Unread</span>
                      <span className="font-semibold text-red-600">
                        {notifications.unreadCount}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Urgent</span>
                      <span className="font-semibold text-orange-600">
                        {notifications.urgentCount}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Total</span>
                      <span className="font-semibold text-gray-900">
                        {notifications.notifications.length}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Quick Actions
                  </h3>
                  <div className="space-y-2">
                    <button className="w-full px-4 py-2 text-left text-teal-600 bg-teal-50 rounded-lg hover:bg-teal-100 transition-colors">
                      Schedule Reminder
                    </button>
                    <button className="w-full px-4 py-2 text-left text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                      Send Bulk SMS
                    </button>
                    <button className="w-full px-4 py-2 text-left text-green-600 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                      Create Alert
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {currentView.charAt(0).toUpperCase() +
                currentView.slice(1).replace(/[_-]/g, " ")}
            </h2>
            <p className="text-gray-600">This section is under development</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        user={auth.user}
        currentView={currentView}
        onViewChange={setCurrentView}
        onLogout={auth.logout}
      />

      <div className="flex-1 flex flex-col">
        <Header user={auth.user} />

        <main className="flex-1 p-6 overflow-y-auto">
          {renderMainContent()}
        </main>

        {/* Offline Indicator */}
        <OfflineIndicator />

        {/* Accessibility Controls */}
        <AccessibilityControls
          user={auth.user}
          onUpdatePreferences={(preferences) => {
            // Update user preferences - in real implementation, this would sync with backend
            console.log("Updating preferences:", preferences);
          }}
        />
      </div>
    </div>
  );
}

function App() {
  const auth = useAuthProvider();

  return (
    <AuthContext.Provider value={auth}>
      <AppContent />
    </AuthContext.Provider>
  );
}

export default App;
