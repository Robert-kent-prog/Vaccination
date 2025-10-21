import React, { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import type { GeospatialData, Child, VaccinationEvent } from "../../types";

interface GeospatialMapProps {
  children: Child[];
  vaccinations: VaccinationEvent[];
  onLocationSelect?: (lat: number, lng: number) => void;
}

const GeospatialMap: React.FC<GeospatialMapProps> = () => {
  const [selectedLocation, setSelectedLocation] = useState<{
    lat: number;
    lng: number;
    data: never;
  } | null>(null);
  const [mapView, setMapView] = useState<"children" | "sites" | "coverage">(
    "children"
  );

  // Mock geospatial data - in real implementation, this would come from a mapping service
  const mockGeospatialData: GeospatialData = {
    childrenByLocation: [
      {
        latitude: -1.2921,
        longitude: 36.8219,
        count: 15,
        complianceRate: 85,
        riskLevel: "low",
      },
      {
        latitude: -1.3021,
        longitude: 36.8319,
        count: 8,
        complianceRate: 65,
        riskLevel: "medium",
      },
      {
        latitude: -1.2821,
        longitude: 36.8119,
        count: 12,
        complianceRate: 45,
        riskLevel: "high",
      },
    ],
    vaccinationSites: [
      {
        id: "site_1",
        name: "Community Health Center A",
        latitude: -1.2921,
        longitude: 36.8219,
        type: "clinic",
        capacity: 50,
        services: ["BCG", "DPT", "Measles", "Polio"],
        operatingHours: "8:00 AM - 5:00 PM",
        contact: "+254700123456",
      },
      {
        id: "site_2",
        name: "Mobile Vaccination Unit",
        latitude: -1.3021,
        longitude: 36.8319,
        type: "mobile",
        capacity: 30,
        services: ["DPT", "Measles"],
        operatingHours: "9:00 AM - 3:00 PM",
        contact: "+254700123457",
      },
    ],
    chwCoverage: [
      {
        chwId: "chw_1",
        chwName: "Maria CHW",
        coverageArea: [
          { latitude: -1.2921, longitude: 36.8219 },
          { latitude: -1.2951, longitude: 36.8249 },
          { latitude: -1.2891, longitude: 36.8189 },
        ],
        assignedChildren: 23,
        performance: 88,
      },
    ],
  };

  const getRiskColor = (riskLevel: "low" | "medium" | "high") => {
    switch (riskLevel) {
      case "low":
        return "bg-green-500";
      case "medium":
        return "bg-yellow-500";
      case "high":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getSiteTypeIcon = (type: string) => {
    switch (type) {
      case "clinic":
        return "🏥";
      case "hospital":
        return "🏨";
      case "mobile":
        return "🚐";
      case "outreach":
        return "⛺";
      default:
        return "📍";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-teal-600" />
            <h3 className="text-lg font-semibold text-gray-900">
              Geographic Coverage
            </h3>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setMapView("children")}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                mapView === "children"
                  ? "bg-teal-100 text-teal-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Children
            </button>
            <button
              onClick={() => setMapView("sites")}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                mapView === "sites"
                  ? "bg-teal-100 text-teal-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Sites
            </button>
            <button
              onClick={() => setMapView("coverage")}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                mapView === "coverage"
                  ? "bg-teal-100 text-teal-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              CHW Coverage
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Mock Map Container */}
        <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-lg h-96 overflow-hidden border-2 border-dashed border-gray-300">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 font-medium">Interactive Map View</p>
              <p className="text-sm text-gray-500 mt-1">
                Integration with mapping service (Google Maps, OpenStreetMap,
                etc.)
              </p>
            </div>
          </div>

          {/* Mock Data Points */}
          {mapView === "children" &&
            mockGeospatialData.childrenByLocation.map((location, index) => (
              <div
                key={index}
                className={`absolute w-6 h-6 rounded-full ${getRiskColor(
                  location.riskLevel
                )} 
                         opacity-80 cursor-pointer transform -translate-x-1/2 -translate-y-1/2
                         hover:scale-110 transition-transform`}
                style={{
                  left: `${30 + index * 25}%`,
                  top: `${40 + index * 15}%`,
                }}
                onClick={() =>
                  setSelectedLocation({
                    lat: location.latitude,
                    lng: location.longitude,
                    data: location,
                  })
                }
              >
                <div className="w-full h-full rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {location.count}
                </div>
              </div>
            ))}

          {mapView === "sites" &&
            mockGeospatialData.vaccinationSites.map((site, index) => (
              <div
                key={site.id}
                className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2
                         hover:scale-110 transition-transform"
                style={{
                  left: `${25 + index * 30}%`,
                  top: `${35 + index * 20}%`,
                }}
                onClick={() =>
                  setSelectedLocation({
                    lat: site.latitude,
                    lng: site.longitude,
                    data: site,
                  })
                }
              >
                <div className="text-2xl">{getSiteTypeIcon(site.type)}</div>
              </div>
            ))}

          {mapView === "coverage" &&
            mockGeospatialData.chwCoverage.map((chw, index) => (
              <div
                key={chw.chwId}
                className="absolute border-2 border-blue-500 border-dashed rounded-lg bg-blue-100 bg-opacity-30"
                style={{
                  left: `${20 + index * 25}%`,
                  top: `${30 + index * 20}%`,
                  width: "120px",
                  height: "80px",
                }}
              >
                <div className="p-2 text-xs text-blue-800 font-medium">
                  {chw.chwName}
                  <br />
                  {chw.assignedChildren} children
                  <br />
                  {chw.performance}% performance
                </div>
              </div>
            ))}
        </div>

        {/* Location Details Panel */}
        {selectedLocation && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">Location Details</h4>
              <button
                onClick={() => setSelectedLocation(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            {mapView === "children" && (
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Children:</span>
                  <span className="ml-2 font-medium">
                    {selectedLocation.data.count}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Compliance:</span>
                  <span className="ml-2 font-medium">
                    {selectedLocation.data.complianceRate}%
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Risk Level:</span>
                  <span
                    className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                      selectedLocation.data.riskLevel === "high"
                        ? "bg-red-100 text-red-800"
                        : selectedLocation.data.riskLevel === "medium"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {selectedLocation.data.riskLevel}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Coordinates:</span>
                  <span className="ml-2 font-mono text-xs">
                    {selectedLocation.lat.toFixed(4)},{" "}
                    {selectedLocation.lng.toFixed(4)}
                  </span>
                </div>
              </div>
            )}

            {mapView === "sites" && (
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-gray-600">Name:</span>
                  <span className="ml-2 font-medium">
                    {selectedLocation.data.name}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Type:</span>
                  <span className="ml-2 capitalize">
                    {selectedLocation.data.type}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Capacity:</span>
                  <span className="ml-2">
                    {selectedLocation.data.capacity} children/day
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Hours:</span>
                  <span className="ml-2">
                    {selectedLocation.data.operatingHours}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Services:</span>
                  <div className="ml-2 flex flex-wrap gap-1 mt-1">
                    {selectedLocation.data.services.map(
                      (service: string, idx: number) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                        >
                          {service}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Map Legend */}
        <div className="mt-6 flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-gray-600">Low Risk</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-gray-600">Medium Risk</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-gray-600">High Risk</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-gray-500">
            <Navigation className="w-4 h-4" />
            <span>Click markers for details</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeospatialMap;
