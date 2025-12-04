import React, { useRef, useEffect, useState } from 'react';
import { compareRoutes, ComparisonRow, Route } from '../services/apiService';
import { getBaselineRoute } from '../utils/baselineUtils';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const GHGComparisonPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [comparisonData, setComparisonData] = useState<ComparisonRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState<'data' | 'visualize'>('data');
  const [baselineRoute, setBaselineRoute] = useState<Route | null>(null);
  const itemsPerPage = 10;

  const targetIntensity = 89.3368;

  // Load baseline on mount
  useEffect(() => {
    const baseline = getBaselineRoute();
    if (baseline) {
      setBaselineRoute(baseline);
    }
  }, []);

  // Load comparison data on mount
  useEffect(() => {
    const loadComparison = async () => {
      try {
        setLoading(true);
        const data = await compareRoutes();
        setComparisonData(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load comparison data');
        console.error('Error loading comparison data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadComparison();
  }, []);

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

  // Calculate summary stats
  const compliantCount = comparisonData.filter((d) => d.compliant).length;
  const nonCompliantCount = comparisonData.filter((d) => !d.compliant).length;
  const avgPercentDiff = comparisonData.length > 0
    ? (comparisonData.reduce((sum, d) => sum + d.percentDiff, 0) / comparisonData.length).toFixed(1)
    : '0';

  // Pagination logic
  const totalPages = Math.ceil(comparisonData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = comparisonData.slice(startIndex, startIndex + itemsPerPage);

  // Reset to page 1 when data changes
  useEffect(() => {
    setCurrentPage(1);
  }, [comparisonData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto mb-4"></div>
          <p className="text-sky-600 font-semibold">Loading comparison data...</p>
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
            GHG Comparison
          </h1>
          <p className="text-xl text-sky-600 mb-2  font-body">
            Compare baseline route emissions with other routes to measure compliance.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full mt-4"></div>
        </div>

        {/* Target Intensity Info Box */}
        <div className="bg-gradient-to-r from-cyan-100 to-sky-100 rounded-lg p-6 mb-12 ">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-sky-900 mb-2 font-display">FuelEU Maritime Target Intensity</h3>
              <p className="text-sky-700 mb-3 font-body">The regulatory target for GHG intensity that all vessels must comply with.</p>
              <div className="bg-white rounded-lg p-4 inline-block">
                <p className="text-sm text-gray-600 font-body">Target GHG Intensity</p>
                <p className="text-3xl font-extrabold text-cyan-600 font-display">{targetIntensity}</p>
                <p className="text-xs text-gray-500 mt-1 font-body">gCO₂e/MJ</p>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 flex-1 md:flex-none">
              <h4 className="text-sm font-semibold text-gray-700 mb-3 font-body">Calculation Formula</h4>
              <code className="bg-gray-100 p-3 rounded text-xs text-gray-800 font-mono block whitespace-normal break-words">
                percentDiff = ((comparison / baseline) - 1) × 100
              </code>
            </div>
          </div>
        </div>

        {/* Baseline Selection */}
        <div className={`rounded-lg p-6 mb-8 ${baselineRoute ? 'bg-green-50 border-2 border-green-200' : 'bg-blue-50 border-2 border-blue-200'}`}>
          <h2 className={`text-lg font-semibold mb-4 font-display ${baselineRoute ? 'text-green-900' : 'text-blue-900'}`}>
            {baselineRoute ? '✓ Baseline Route Selected' : 'Routes Compared Against Baseline'}
          </h2>
          {baselineRoute ? (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 space-y-2 font-body text-sm">
                <p><span className="font-semibold text-gray-700">Route ID:</span> <span className="text-gray-900">{baselineRoute.routeId}</span></p>
                <p><span className="font-semibold text-gray-700">Vessel Type:</span> <span className="text-gray-900">{baselineRoute.vesselType}</span></p>
                <p><span className="font-semibold text-gray-700">Fuel Type:</span> <span className="text-gray-900">{baselineRoute.fuelType}</span></p>
                <p><span className="font-semibold text-gray-700">GHG Intensity:</span> <span className="text-gray-900">{baselineRoute.ghgIntensity.toFixed(2)} gCO₂eq/t·nm</span></p>
                <p><span className="font-semibold text-gray-700">Year:</span> <span className="text-gray-900">{baselineRoute.year}</span></p>
              </div>
              <p className="text-green-700 text-sm font-body">All comparisons below are against this baseline route. The table shows how other routes differ from this baseline.</p>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-700 mb-2 font-body">No baseline selected yet. Set a baseline in the Route Analysis page to compare routes against it.</p>
              </div>
              <button 
                onClick={() => window.location.href = '/route-analysis'}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-all transform hover:scale-105 font-accent whitespace-nowrap"
              >
                Go to Route Analysis
              </button>
            </div>
          )}
        </div>

        {/* Tabs and Content Section */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('data')}
              className={`flex-1 px-6 py-4 text-sm font-semibold transition-colors ${
                activeTab === 'data'
                  ? 'bg-sky-500 text-white border-b-4 border-sky-600'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              📊 Data Table
            </button>
            <button
              onClick={() => setActiveTab('visualize')}
              className={`flex-1 px-6 py-4 text-sm font-semibold transition-colors ${
                activeTab === 'visualize'
                  ? 'bg-sky-500 text-white border-b-4 border-sky-600'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              📈 Visualizations
            </button>
          </div>

          {/* Data Tab Content */}
          {activeTab === 'data' && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-sky-500 to-cyan-500 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold font-display">Route ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold font-display">Baseline GHG (gCO₂e/MJ)</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold font-display">Comparison GHG (gCO₂e/MJ)</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold font-display">% Difference</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold font-display">Compliant</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {paginatedData.map((data) => (
                    <tr key={data.routeId} className="hover:bg-sky-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-semibold text-sky-600 font-body">{data.routeId}</td>
                      <td className="px-6 py-4 text-sm text-gray-700 font-body">{data.baselineIntensity.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm text-gray-700 font-body">{data.comparisonIntensity.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm font-semibold font-body">
                        <span className={data.percentDiff > 0 ? 'text-red-600' : 'text-green-600'}>
                          {data.percentDiff > 0 ? '+' : ''}{data.percentDiff.toFixed(2)}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold font-body">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            data.compliant
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {data.compliant ? '✓ Compliant' : '✗ Non-Compliant'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Visualize Tab Content */}
          {activeTab === 'visualize' && (
            <div className="p-8">
              {comparisonData.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500 font-body mb-2">No data available</p>
                  <p className="text-sm text-gray-400 font-body">Charts will appear once you set a baseline route.</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {/* GHG Intensity Comparison Bar Chart */}
                  <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-sky-900 mb-4 font-display">GHG Intensity Comparison</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={comparisonData.slice(0, 10)}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="routeId" angle={-45} textAnchor="end" height={80} />
                        <YAxis />
                        <Tooltip formatter={(value: any) => typeof value === 'number' ? value.toFixed(2) : value} />
                        <Legend />
                        <Bar dataKey="baselineIntensity" fill="#0ea5e9" name="Baseline GHG" />
                        <Bar dataKey="comparisonIntensity" fill="#f59e0b" name="Comparison GHG" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Compliance Status Pie Chart */}
                  <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-sky-900 mb-4 font-display">Compliance Status Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Compliant', value: compliantCount, fill: '#10b981' },
                            { name: 'Non-Compliant', value: nonCompliantCount, fill: '#ef4444' },
                          ]}
                          cx="50%"
                          cy="50%"
                          labelLine={true}
                          label={({ name, value }) => `${name}: ${value}`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          <Cell fill="#10b981" />
                          <Cell fill="#ef4444" />
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Percentage Difference Bar Chart */}
                  <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-sky-900 mb-4 font-display">Percentage Difference by Route</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={comparisonData.slice(0, 10)}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="routeId" angle={-45} textAnchor="end" height={80} />
                        <YAxis />
                        <Tooltip formatter={(value: any) => typeof value === 'number' ? `${value.toFixed(2)}%` : value} />
                        <Bar dataKey="percentDiff" fill="#8b5cf6" name="% Difference" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Distribution Histogram */}
                  <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-sky-900 mb-4 font-display">Comparison GHG Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart
                        data={comparisonData
                          .map((d) => ({ range: `${Math.floor(d.comparisonIntensity / 10) * 10}-${Math.floor(d.comparisonIntensity / 10) * 10 + 10}`, count: 1 }))
                          .reduce((acc, item) => {
                            const existing = acc.find((x) => x.range === item.range);
                            if (existing) existing.count += 1;
                            else acc.push(item);
                            return acc;
                          }, [] as any[])}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="range" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="#06b6d4" name="Frequency" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Pagination Controls - Only for Data Tab */}
          {activeTab === 'data' && comparisonData.length > itemsPerPage && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
              <div className="text-sm text-gray-600">
                Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, comparisonData.length)} of {comparisonData.length} routes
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

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 ">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <p className="text-green-600 text-sm font-semibold font-body">Compliant Routes</p>
            <p className="text-3xl font-extrabold text-green-900 mt-2 font-display">{compliantCount}</p>
            <p className="text-xs text-gray-500 mt-2 font-body">Within regulatory limits</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <p className="text-red-600 text-sm font-semibold font-body">Non-Compliant Routes</p>
            <p className="text-3xl font-extrabold text-red-900 mt-2 font-display">{nonCompliantCount}</p>
            <p className="text-xs text-gray-500 mt-2 font-body">Exceeds target intensity</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-blue-600 text-sm font-semibold font-body">Average % Difference</p>
            <p className="text-3xl font-extrabold text-blue-900 mt-2 font-display">{avgPercentDiff}%</p>
            <p className="text-xs text-gray-500 mt-2 font-body">Across all routes</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GHGComparisonPage;
