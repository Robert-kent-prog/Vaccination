import React, { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  Users,
  Calendar,
  Filter,
  Eye,
} from "lucide-react";
import type {
  DashboardStats,
  CHWPerformance,
  Child,
  VaccinationEvent,
} from "../../types";

interface AdvancedAnalyticsProps {
  stats: DashboardStats;
  children: Child[];
  vaccinations: VaccinationEvent[];
  chwPerformance: CHWPerformance[];
}

const AdvancedAnalytics: React.FC<AdvancedAnalyticsProps> = ({
  stats,
  chwPerformance,
}) => {
  const [selectedTimeRange, setSelectedTimeRange] = useState("30d");
  const [selectedMetric, setSelectedMetric] = useState("compliance");
  const [showFilters, setShowFilters] = useState(false);

  const timeRanges = [
    { value: "7d", label: "Last 7 days" },
    { value: "30d", label: "Last 30 days" },
    { value: "90d", label: "Last 3 months" },
    { value: "1y", label: "Last year" },
  ];

  const metrics = [
    { value: "compliance", label: "Compliance Rate" },
    { value: "coverage", label: "Vaccine Coverage" },
    { value: "dropout", label: "Dropout Rate" },
    { value: "timeliness", label: "Timeliness" },
  ];

  // Mock trend data
  const trendData = {
    compliance: [78, 82, 85, 88, 87, 90, 92],
    coverage: [65, 68, 72, 75, 78, 80, 83],
    dropout: [15, 12, 10, 8, 9, 7, 5],
    timeliness: [70, 73, 76, 79, 82, 85, 88],
  };

  const exportData = (format: "csv" | "pdf" | "excel") => {
    console.log(`Exporting analytics data as ${format}`);
    // Implementation would generate and download the file
  };

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Advanced Analytics
          </h2>
          <p className="text-gray-600">
            Comprehensive insights and performance metrics
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-3 py-2 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center space-x-2"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>

          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          >
            {timeRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => exportData("csv")}
              className="px-3 py-2 text-gray-600 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-50"
            >
              CSV
            </button>
            <button
              onClick={() => exportData("pdf")}
              className="px-3 py-2 text-gray-600 bg-white border-t border-b border-gray-300 hover:bg-gray-50"
            >
              PDF
            </button>
            <button
              onClick={() => exportData("excel")}
              className="px-3 py-2 text-gray-600 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-50"
            >
              Excel
            </button>
          </div>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Filter Options
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Age Group
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500">
                <option value="">All Ages</option>
                <option value="0-6m">0-6 months</option>
                <option value="6-12m">6-12 months</option>
                <option value="1-2y">1-2 years</option>
                <option value="2-5y">2-5 years</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500">
                <option value="">All Locations</option>
                <option value="district-a">District A</option>
                <option value="district-b">District B</option>
                <option value="district-c">District C</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                CHW
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500">
                <option value="">All CHWs</option>
                {chwPerformance.map((chw) => (
                  <option key={chw.chwId} value={chw.chwId}>
                    {chw.chwName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Risk Level
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500">
                <option value="">All Risk Levels</option>
                <option value="low">Low Risk</option>
                <option value="medium">Medium Risk</option>
                <option value="high">High Risk</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Overall Compliance
              </p>
              <p className="text-3xl font-bold text-teal-600">
                {stats.complianceRate}%
              </p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +5.2% from last month
              </p>
            </div>
            <div className="p-3 bg-teal-100 rounded-lg">
              <BarChart3 className="w-6 h-6 text-teal-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Fully Immunized
              </p>
              <p className="text-3xl font-bold text-green-600">
                {stats.fullyImmunized}
              </p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +12 this week
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Dropout Rate</p>
              <p className="text-3xl font-bold text-red-600">5.2%</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="w-4 h-4 mr-1 rotate-180" />
                -1.8% improvement
              </p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Avg Response Time
              </p>
              <p className="text-3xl font-bold text-blue-600">2.4h</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="w-4 h-4 mr-1 rotate-180" />
                -0.6h faster
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Trend Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Performance Trends
            </h3>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="px-3 py-1 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
            >
              {metrics.map((metric) => (
                <option key={metric.value} value={metric.value}>
                  {metric.label}
                </option>
              ))}
            </select>
          </div>

          <div className="h-64 flex items-end justify-between space-x-2">
            {trendData[selectedMetric as keyof typeof trendData].map(
              (value, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-teal-500 to-teal-400 rounded-t-lg transition-all duration-300 hover:from-teal-600 hover:to-teal-500"
                    style={{ height: `${(value / 100) * 200}px` }}
                  />
                  <div className="text-xs text-gray-500 mt-2">
                    Week {index + 1}
                  </div>
                  <div className="text-sm font-medium text-gray-900">
                    {value}%
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">
            Vaccine Coverage by Type
          </h3>
          <div className="space-y-4">
            {Object.entries(stats.coverageByVaccine).map(
              ([vaccine, coverage]) => (
                <div key={vaccine}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      {vaccine}
                    </span>
                    <span className="text-sm font-semibold text-gray-900">
                      {coverage.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-teal-500 to-blue-500 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${coverage}%` }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* CHW Performance Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            CHW Performance Ranking
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  CHW Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned Children
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vaccinations This Month
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Compliance Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Response Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rating
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {chwPerformance.map((chw, index) => (
                <tr key={chw.chwId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center mr-3">
                        <span className="text-sm font-medium text-teal-600">
                          {chw.chwName.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {chw.chwName}
                        </div>
                        <div className="text-sm text-gray-500">
                          #{index + 1} Rank
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {chw.assignedChildren}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {chw.vaccinationsThisMonth}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className="bg-teal-500 h-2 rounded-full"
                          style={{ width: `${chw.complianceRate}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-900">
                        {chw.complianceRate}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {chw.averageResponseTime}h
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={
                              i < chw.rating
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">
                        {chw.rating}/5
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Predictive Insights */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">
          AI-Powered Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Eye className="w-5 h-5 text-blue-600" />
              <h4 className="font-medium text-blue-900">Risk Prediction</h4>
            </div>
            <p className="text-sm text-blue-800">
              23 children are predicted to miss their next vaccination based on
              historical patterns.
            </p>
            <button className="mt-2 text-sm text-blue-600 hover:text-blue-800 font-medium">
              View Details →
            </button>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <h4 className="font-medium text-green-900">Optimization</h4>
            </div>
            <p className="text-sm text-green-800">
              Optimal outreach time for District A is Tuesday mornings (87%
              response rate).
            </p>
            <button className="mt-2 text-sm text-green-600 hover:text-green-800 font-medium">
              Apply Suggestion →
            </button>
          </div>

          <div className="p-4 bg-yellow-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Calendar className="w-5 h-5 text-yellow-600" />
              <h4 className="font-medium text-yellow-900">Capacity Planning</h4>
            </div>
            <p className="text-sm text-yellow-800">
              Vaccination demand will increase by 15% next month. Consider
              additional resources.
            </p>
            <button className="mt-2 text-sm text-yellow-600 hover:text-yellow-800 font-medium">
              Plan Resources →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedAnalytics;
