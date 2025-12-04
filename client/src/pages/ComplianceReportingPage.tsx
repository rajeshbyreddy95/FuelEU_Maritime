import React, { useRef, useEffect, useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CompliancePDFTemplate } from '../templates/CompliancePDFTemplate';

interface ComplianceReport {
  shipId: string;
  year: number;
  actualIntensity: number;
  targetIntensity: number;
  cbValue: number;
  penalty: number | null;
}

const ComplianceReportingPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [reportData] = useState<ComplianceReport[]>([
    {
      shipId: 'SHIP001',
      year: 2024,
      actualIntensity: 8.2,
      targetIntensity: 89.3368,
      cbValue: 1250,
      penalty: null,
    },
    {
      shipId: 'SHIP002',
      year: 2024,
      actualIntensity: 12.1,
      targetIntensity: 89.3368,
      cbValue: 320,
      penalty: null,
    },
    {
      shipId: 'SHIP003',
      year: 2024,
      actualIntensity: 95.8,
      targetIntensity: 89.3368,
      cbValue: -450,
      penalty: 5000,
    },
    {
      shipId: 'SHIP004',
      year: 2024,
      actualIntensity: 7.9,
      targetIntensity: 89.3368,
      cbValue: 890,
      penalty: null,
    },
    {
      shipId: 'SHIP005',
      year: 2023,
      actualIntensity: 9.5,
      targetIntensity: 89.3368,
      cbValue: 560,
      penalty: null,
    },
  ]);
  // const [loading] = useState(false); // For future API integration

  // Calculate metrics from report data
  const totalEnergy = 28500; // MJ
  const avgIntensity = reportData.length > 0
    ? reportData.reduce((sum, r) => sum + r.actualIntensity, 0) / reportData.length
    : 0;
  const totalSurplus = reportData.reduce((sum, report) => (report.cbValue > 0 ? sum + report.cbValue : sum), 0);
  const totalDeficit = Math.abs(
    reportData.reduce((sum, report) => (report.cbValue < 0 ? sum + report.cbValue : sum), 0)
  );

  // Prepare data for charts
  const cbComparisonData = reportData.map((r) => ({
    shipId: r.shipId,
    cbValue: r.cbValue,
    year: r.year,
  }));

  const complianceStatusData = [
    { name: 'Compliant', value: reportData.filter((r) => r.penalty === null).length, fill: '#10b981' },
    { name: 'Non-Compliant', value: reportData.filter((r) => r.penalty !== null).length, fill: '#ef4444' },
  ];

  // Handle CSV Export
  const handleExportCSV = () => {
    const headers = ['Ship ID', 'Year', 'Actual Intensity', 'Target Intensity', 'CB Value', 'Penalty'];
    const rows = reportData.map((r) => [
      r.shipId,
      r.year,
      r.actualIntensity.toFixed(2),
      r.targetIntensity.toFixed(4),
      r.cbValue,
      r.penalty ? `€${r.penalty}` : 'None',
    ]);

    const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `compliance_report_${new Date().getTime()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle PDF Export with Template
  const handleExportPDF = () => {
    // Prepare metrics
    const metrics = {
      totalEnergy,
      avgIntensity,
      totalSurplus,
      totalDeficit,
      compliantCount: reportData.filter((r) => r.penalty === null).length,
      nonCompliantCount: reportData.filter((r) => r.penalty !== null).length,
      totalShips: new Set(reportData.map((r) => r.shipId)).size,
    };

    // Generate PDF using template
    const pdfTemplate = new CompliancePDFTemplate();
    pdfTemplate.generate(reportData, metrics);
    pdfTemplate.save(`FuelEU_Compliance_Report_${new Date().getTime()}.pdf`);
  };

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

  return (
    <>
      {/* Main Page Content */}
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <h1 className="text-5xl font-extrabold text-sky-900 mb-4 font-display">
            Compliance Reporting
          </h1>
          <p className="text-xl text-sky-600 mb-2 font-body">
            Generate compliance summaries for each ship and reporting year.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full mt-4"></div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-sky-500">
            <p className="text-sky-600 text-sm font-semibold font-body">Total Energy in Scope</p>
            <p className="text-3xl font-extrabold text-sky-900 mt-2 font-display">{totalEnergy.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-2 font-body">MJ</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-cyan-500">
            <p className="text-cyan-600 text-sm font-semibold font-body">Avg GHG Intensity</p>
            <p className="text-3xl font-extrabold text-cyan-900 mt-2 font-display">{avgIntensity.toFixed(2)}</p>
            <p className="text-xs text-gray-500 mt-2 font-body">gCO₂e/MJ</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-green-500">
            <p className="text-green-600 text-sm font-semibold font-body">Total Surplus</p>
            <p className="text-3xl font-extrabold text-green-900 mt-2 font-display">{totalSurplus}</p>
            <p className="text-xs text-gray-500 mt-2 font-body">Credits</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-red-500">
            <p className="text-red-600 text-sm font-semibold font-body">Total Deficit</p>
            <p className="text-3xl font-extrabold text-red-900 mt-2 font-display">{totalDeficit}</p>
            <p className="text-xs text-gray-500 mt-2 font-body">Credits</p>
          </div>
        </div>

        {/* Compliance Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-sky-500 to-cyan-500 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">Ship ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">Year</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">Actual Intensity (gCO₂e/MJ)</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">Target Intensity (gCO₂e/MJ)</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">CB Value</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold font-display">Penalty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {reportData.map((report: ComplianceReport) => (
                  <tr key={`${report.shipId}-${report.year}`} className="hover:bg-sky-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-sky-600 font-body">{report.shipId}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-body">{report.year}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-semibold font-body">{report.actualIntensity.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-body">{report.targetIntensity.toFixed(4)}</td>
                    <td className="px-6 py-4 text-sm font-semibold font-body">
                      <span className={report.cbValue >= 0 ? 'text-green-600' : 'text-red-600'}>
                        {report.cbValue >= 0 ? '+' : ''}{report.cbValue}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold font-body">
                      {report.penalty ? (
                        <span className="text-red-600 font-bold">€{report.penalty.toLocaleString()}</span>
                      ) : (
                        <span className="text-green-600">None</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Export Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-r from-sky-100 to-cyan-100 rounded-lg p-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-sky-900 mb-1 font-display">Export as PDF</h3>
              <p className="text-sky-700 text-sm font-body">Download beautiful compliance report</p>
            </div>
            <button
              onClick={handleExportPDF}
              className="bg-sky-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-sky-700 transition-all transform hover:scale-105 font-accent"
            >
              📄 Download PDF
            </button>
          </div>
          <div className="bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg p-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-cyan-900 mb-1 font-display">Export as CSV</h3>
              <p className="text-cyan-700 text-sm font-body">Download data for spreadsheet analysis</p>
            </div>
            <button
              onClick={handleExportCSV}
              className="bg-cyan-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-cyan-700 transition-all transform hover:scale-105 font-accent"
            >
              📊 Export CSV
            </button>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* CB Comparison Chart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-sky-900 mb-4 font-display">CB Values by Ship</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cbComparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="shipId" />
                <YAxis />
                <Tooltip formatter={(value: any) => `${value} CB`} />
                <Bar dataKey="cbValue" fill="#0ea5e9" name="CB Value" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Compliance Status Pie Chart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-sky-900 mb-4 font-display">Compliance Status</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={complianceStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {complianceStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PDF Template Ends */}
      </div>

      {/* Main Page Content */}
      <div ref={pageRef} className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
        {/* Report Details Section */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-sky-900 mb-4 font-display">Report Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm font-body">
            <div className="border-l-4 border-sky-500 pl-4">
              <p className="text-gray-600 font-semibold">Total Ships Reported</p>
              <p className="text-2xl font-extrabold text-sky-900 mt-2">{new Set(reportData.map((r: ComplianceReport) => r.shipId)).size}</p>
            </div>
            <div className="border-l-4 border-cyan-500 pl-4">
              <p className="text-gray-600 font-semibold">Reporting Years</p>
              <p className="text-2xl font-extrabold text-cyan-900 mt-2">{new Set(reportData.map((r: ComplianceReport) => r.year)).size}</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <p className="text-gray-600 font-semibold">Compliant Ships</p>
              <p className="text-2xl font-extrabold text-green-900 mt-2">
                {reportData.filter((r: ComplianceReport) => r.penalty === null).length}
              </p>
            </div>
            <div className="border-l-4 border-red-500 pl-4">
              <p className="text-gray-600 font-semibold">Ships with Penalties</p>
              <p className="text-2xl font-extrabold text-red-900 mt-2">
                {reportData.filter((r: ComplianceReport) => r.penalty !== null).length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default ComplianceReportingPage;
