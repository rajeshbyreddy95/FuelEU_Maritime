import React, { useRef, useEffect, useState } from 'react';
import { getRoutes, setBaseline, Route } from '../services/apiService';
import { getBaselineRoute, clearBaselineRoute } from '../utils/baselineUtils';

const RouteAnalysisPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [baselineLoading, setBaselineLoading] = useState(false);
  const [filters, setFilters] = useState({
    vesselType: '',
    fuelType: '',
    year: '',
  });
  const [filteredRoutes, setFilteredRoutes] = useState<Route[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [baselineRoute, setBaselineRoute] = useState<Route | null>(null);
  const itemsPerPage = 10;

  // Load routes on mount
  useEffect(() => {
    const loadRoutes = async () => {
      try {
        setLoading(true);
        const data = await getRoutes();
        setRoutes(data);
        setFilteredRoutes(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load routes');
        console.error('Error loading routes:', err);
      } finally {
        setLoading(false);
      }
    };

    loadRoutes();
  }, []);

  // Apply filters when filter state changes
  useEffect(() => {
    if (routes.length === 0) {
      setFilteredRoutes([]);
      return;
    }

    let filtered = routes;

    if (filters.vesselType) {
      filtered = filtered.filter((r) => r.vesselType === filters.vesselType);
    }
    if (filters.fuelType) {
      filtered = filtered.filter((r) => r.fuelType === filters.fuelType);
    }
    if (filters.year) {
      filtered = filtered.filter((r) => r.year.toString() === filters.year);
    }

    setFilteredRoutes(filtered);
  }, [filters, routes]);

  // Pagination logic
  const totalPages = Math.ceil(filteredRoutes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRoutes = filteredRoutes.slice(startIndex, startIndex + itemsPerPage);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  // Animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = pageRef.current?.querySelectorAll('[data-animate]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Calculate KPI metrics from filtered routes
  const calculateMetrics = () => {
    const totalDistance = filteredRoutes.reduce((sum, r) => sum + r.distance, 0);
    const totalEmissions = filteredRoutes.reduce((sum, r) => sum + r.totalEmissions, 0);
    const avgGhgIntensity = filteredRoutes.length > 0 
      ? (filteredRoutes.reduce((sum, r) => sum + r.ghgIntensity, 0) / filteredRoutes.length).toFixed(2)
      : '0';

    return {
      totalRoutes: filteredRoutes.length,
      avgGhgIntensity,
      totalDistance,
      totalEmissions: totalEmissions.toFixed(1),
    };
  };

  const metrics = calculateMetrics();

  const handleSetBaseline = async (route: Route) => {
    try {
      setBaselineLoading(true);
      await setBaseline(route.routeId);
      setBaselineRoute(route);
      // Store in localStorage for persistence
      localStorage.setItem('baselineRoute', JSON.stringify(route));
    } catch (err) {
      alert(`Failed to set baseline: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setBaselineLoading(false);
    }
  };

  // Load baseline from localStorage on component mount
  useEffect(() => {
    const stored = getBaselineRoute();
    if (stored) {
      setBaselineRoute(stored);
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto mb-4"></div>
          <p className="text-sky-600 font-semibold">Loading routes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 font-semibold mb-4">Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-sky-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-sky-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <h1 className="text-5xl font-extrabold text-sky-900 mb-4 font-display">
            Route Analysis
          </h1>
          <p className="text-xl text-sky-600 mb-2 font-body">
            View all shipping routes, emissions, fuel consumption, and performance metrics.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full mt-4"></div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-sky-500">
            <p className="text-sky-600 text-sm font-semibold font-body">Total Routes</p>
            <p className="text-3xl font-extrabold text-sky-900 mt-2 font-display">{metrics.totalRoutes}</p>
            <p className="text-xs text-gray-500 mt-2">Tracked this year</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-cyan-500">
            <p className="text-cyan-600 text-sm font-semibold font-body">Avg GHG Intensity</p>
            <p className="text-3xl font-extrabold text-cyan-900 mt-2 font-display">{metrics.avgGhgIntensity}</p>
            <p className="text-xs text-gray-500 mt-2">gCO₂e/MJ</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-500">
            <p className="text-blue-600 text-sm font-semibold font-body">Total Distance</p>
            <p className="text-3xl font-extrabold text-blue-900 mt-2 font-display">{metrics.totalDistance.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-2">nautical miles</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-teal-500">
            <p className="text-teal-600 text-sm font-semibold font-body">Total Emissions</p>
            <p className="text-3xl font-extrabold text-teal-900 mt-2 font-display">{metrics.totalEmissions}</p>
            <p className="text-xs text-gray-500 mt-2">metric tons CO₂e</p>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-lg font-semibold text-sky-900 mb-4 font-display">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 font-body">Vessel Type</label>
              <select
                name="vesselType"
                value={filters.vesselType}
                onChange={(e) => setFilters((prev) => ({ ...prev, vesselType: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 font-body"
              >
                <option value="">All Vessel Types</option>
                <option value="Panamax">Panamax</option>
                <option value="Handysize">Handysize</option>
                <option value="Suezmax">Suezmax</option>
                <option value="NewGenship">NewGenship</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 font-body">Fuel Type</label>
              <select
                name="fuelType"
                value={filters.fuelType}
                onChange={(e) => setFilters((prev) => ({ ...prev, fuelType: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 font-body"
              >
                <option value="">All Fuel Types</option>
                <option value="HFO">HFO</option>
                <option value="MGO">MGO</option>
                <option value="LNG">LNG</option>
                <option value="LSFO">LSFO</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 font-body">Year</label>
              <select
                name="year"
                value={filters.year}
                onChange={(e) => setFilters((prev) => ({ ...prev, year: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 font-body"
              >
                <option value="">All Years</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full bg-sky-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-sky-600 transition-all transform hover:scale-105 font-accent">
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Routes Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            {filteredRoutes.length === 0 ? (
              <div className="p-6 text-center text-gray-500">
                <p>No routes found. Try adjusting your filters.</p>
              </div>
            ) : (
            <table className="w-full">
              <thead className="bg-gradient-to-r from-sky-500 to-cyan-500 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">Route ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">Vessel Type</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">Fuel Type</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">Year</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">GHG Intensity (gCO₂e/MJ)</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">Fuel Consumption (tons)</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">Distance (nm)</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">Total Emissions (tons)</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paginatedRoutes.map((route) => (
                  <tr key={route.id} className="hover:bg-sky-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-sky-600 font-body">{route.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-body">{route.vesselType}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-body">{route.fuelType}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-body">{route.year}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-semibold font-body">{route.ghgIntensity}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-body">{route.fuelConsumption.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-body">{route.distance.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-semibold font-body">{route.totalEmissions.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm">
                      <button
                        onClick={() => handleSetBaseline(route)}
                        disabled={baselineRoute?.routeId === route.routeId || baselineLoading}
                        className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                          baselineRoute?.routeId === route.routeId
                            ? 'bg-green-500 text-white'
                            : 'bg-sky-500 text-white hover:bg-sky-600'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        {baselineRoute?.routeId === route.routeId ? '✓ Set' : 'Set Baseline'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            )}
          </div>
          {filteredRoutes.length > itemsPerPage && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
              <div className="text-sm text-gray-600">
                Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredRoutes.length)} of {filteredRoutes.length} routes
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-sm font-semibold text-sky-600 border border-sky-300 rounded-lg hover:bg-sky-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-2 text-sm font-semibold rounded-lg ${
                        currentPage === page
                          ? 'bg-sky-500 text-white'
                          : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 text-sm font-semibold text-sky-600 border border-sky-300 rounded-lg hover:bg-sky-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Set Baseline Section */}
        <div className="mt-8">
          {baselineRoute ? (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">✓</span>
                    <h3 className="text-xl font-semibold text-green-900 font-display">Baseline Route Set</h3>
                  </div>
                  <div className="bg-white bg-opacity-60 rounded p-4 space-y-2 font-body text-sm">
                    <p><span className="font-semibold text-gray-700">Route ID:</span> <span className="text-gray-900">{baselineRoute.routeId}</span></p>
                    <p><span className="font-semibold text-gray-700">Vessel Type:</span> <span className="text-gray-900">{baselineRoute.vesselType}</span></p>
                    <p><span className="font-semibold text-gray-700">Fuel Type:</span> <span className="text-gray-900">{baselineRoute.fuelType}</span></p>
                    <p><span className="font-semibold text-gray-700">GHG Intensity:</span> <span className="text-gray-900">{baselineRoute.ghgIntensity.toFixed(2)} gCO₂eq/t·nm</span></p>
                    <p><span className="font-semibold text-gray-700">Year:</span> <span className="text-gray-900">{baselineRoute.year}</span></p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setBaselineRoute(null);
                    clearBaselineRoute();
                  }}
                  className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-all whitespace-nowrap font-accent"
                >
                  Clear Baseline
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-r from-sky-100 to-cyan-100 rounded-lg p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-xl font-semibold text-sky-900 mb-2 font-display">Set Baseline Route</h3>
                  <p className="text-sky-700 font-body">Select a route from the table above to establish it as your compliance baseline for comparison purposes.</p>
                </div>
                <p className="text-sky-600 font-semibold font-body">← Click "Set Baseline" in the table</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RouteAnalysisPage;
