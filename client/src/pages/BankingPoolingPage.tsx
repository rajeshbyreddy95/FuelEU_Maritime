import React, { useRef, useEffect, useState } from 'react';

interface BankingData {
  year: number;
  cbBefore: number;
  cbAfter: number;
  applied: number;
}

interface Pool {
  poolId: string;
  shipIds: string[];
  totalCB: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

const BankingPoolingPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [selectedYear, setSelectedYear] = useState<string>('2024');
  const [alertMessage, setAlertMessage] = useState<{ type: 'error' | 'success'; message: string } | null>(null);
  const [bankingData] = useState<BankingData[]>([
    { year: 2024, cbBefore: 1250, cbAfter: 1250, applied: 0 },
    { year: 2023, cbBefore: 850, cbAfter: 750, applied: 100 },
    { year: 2022, cbBefore: -200, cbAfter: -200, applied: 0 },
  ]);
  const [allShips] = useState<{ shipId: string; cbBefore: number; cbAfter: number }[]>([
    { shipId: 'SHIP001', cbBefore: 450, cbAfter: 450 },
    { shipId: 'SHIP002', cbBefore: 320, cbAfter: 320 },
    { shipId: 'SHIP003', cbBefore: -150, cbAfter: -150 },
    { shipId: 'SHIP004', cbBefore: 280, cbAfter: 280 },
    { shipId: 'SHIP005', cbBefore: -200, cbAfter: -200 },
    { shipId: 'SHIP006', cbBefore: 520, cbAfter: 520 },
  ]);
  const [poolShips] = useState<{ shipId: string; cbBefore: number; cbAfter: number }[]>([
    { shipId: 'SHIP001', cbBefore: 450, cbAfter: 450 },
    { shipId: 'SHIP002', cbBefore: 320, cbAfter: 320 },
    { shipId: 'SHIP003', cbBefore: -150, cbAfter: -150 },
    { shipId: 'SHIP004', cbBefore: 280, cbAfter: 280 },
  ]);
  const [createdPools, setCreatedPools] = useState<Pool[]>([]);
  const [showCreatePoolModal, setShowCreatePoolModal] = useState(false);
  const [selectedShipsForPool, setSelectedShipsForPool] = useState<string[]>([]);
  // const [loading] = useState(false); // For future API integration

  const poolSum = poolShips.reduce((sum, ship) => sum + ship.cbBefore, 0);
  const isPoolValid = poolSum >= 0;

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

  const handleBankSurplus = () => {
    const currentBanking = bankingData.find((b: BankingData) => b.year === parseInt(selectedYear));
    if (currentBanking && currentBanking.cbBefore < 0) {
      setAlertMessage({ type: 'error', message: 'Cannot bank negative CB (deficit)' });
    } else {
      setAlertMessage({ type: 'success', message: `Successfully banked surplus for ${selectedYear}` });
    }
  };

  const handleApplyBanked = () => {
    setAlertMessage({ type: 'success', message: `Applied banked credits for ${selectedYear}` });
  };

  const handleToggleShipSelection = (shipId: string) => {
    setSelectedShipsForPool((prev) =>
      prev.includes(shipId) ? prev.filter((id) => id !== shipId) : [...prev, shipId]
    );
  };

  const handleCreatePool = () => {
    if (selectedShipsForPool.length < 2) {
      setAlertMessage({ type: 'error', message: 'Please select at least 2 ships to create a pool' });
      return;
    }

    const selectedShipData = allShips.filter((ship) => selectedShipsForPool.includes(ship.shipId));
    const totalCB = selectedShipData.reduce((sum, ship) => sum + ship.cbBefore, 0);

    if (totalCB < 0) {
      setAlertMessage({ type: 'error', message: 'Pool total CB cannot be negative. Select ships with surplus.' });
      return;
    }

    const newPool: Pool = {
      poolId: `POOL${String(createdPools.length + 1).padStart(3, '0')}`,
      shipIds: selectedShipsForPool,
      totalCB,
      status: 'active',
      createdAt: new Date().toLocaleDateString(),
    };

    setCreatedPools((prev) => [...prev, newPool]);
    setSelectedShipsForPool([]);
    setShowCreatePoolModal(false);
    setAlertMessage({ type: 'success', message: `Pool ${newPool.poolId} created successfully with ${selectedShipsForPool.length} ships` });
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <h1 data-animate className="text-5xl font-extrabold text-sky-900 mb-4 opacity-0 font-display">
            Banking & Pooling
          </h1>
          <p data-animate className="text-xl text-sky-600 mb-2 opacity-0 font-body" style={{ transitionDelay: '100ms' }}>
            Manage compliance credits through banking surplus and pooling multiple vessels.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full mt-4"></div>
        </div>

        {/* Alert Messages */}
        {alertMessage && (
          <div
            data-animate
            className={`mb-8 p-4 rounded-lg flex items-start gap-4 opacity-0 ${
              alertMessage.type === 'error'
                ? 'bg-red-50 border border-red-200'
                : 'bg-green-50 border border-green-200'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <span className={`text-2xl ${alertMessage.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>
              {alertMessage.type === 'error' ? '⚠️' : '✓'}
            </span>
            <div>
              <h4
                className={`font-semibold font-display ${
                  alertMessage.type === 'error' ? 'text-red-900' : 'text-green-900'
                }`}
              >
                {alertMessage.type === 'error' ? 'Error' : 'Success'}
              </h4>
              <p
                className={`text-sm mt-1 font-body ${
                  alertMessage.type === 'error' ? 'text-red-700' : 'text-green-700'
                }`}
              >
                {alertMessage.message}
              </p>
            </div>
          </div>
        )}

        {/* Banking Section */}
        <div data-animate className="mb-12 opacity-0" style={{ transitionDelay: '300ms' }}>
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-sky-900 mb-2 font-display">Compliance Banking</h2>
            <p className="text-sky-600 font-body">Bank surplus compliance credits for future years.</p>
          </div>

          {/* Year Selection */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3 font-body">Select Year</label>
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 font-body"
              >
                {bankingData.map((data: BankingData) => (
                  <option key={data.year} value={data.year}>
                    {data.year}
                  </option>
                ))}
              </select>
              <div className="flex gap-3">
                <button
                  onClick={handleBankSurplus}
                  className="bg-sky-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-sky-600 transition-all transform hover:scale-105 font-accent"
                >
                  Bank Surplus
                </button>
                <button
                  onClick={handleApplyBanked}
                  className="bg-cyan-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-cyan-600 transition-all transform hover:scale-105 font-accent"
                >
                  Apply Banked Credits
                </button>
              </div>
            </div>
          </div>

          {/* Banking Data Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bankingData.find((b: BankingData) => b.year === parseInt(selectedYear)) && (
              <>
                <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-sky-500">
                  <p className="text-sky-600 text-sm font-semibold font-body">CB Before</p>
                  <p className="text-3xl font-extrabold text-sky-900 mt-2 font-display">
                    {bankingData.find((b: BankingData) => b.year === parseInt(selectedYear))?.cbBefore}
                  </p>
                  <p className="text-xs text-gray-500 mt-2 font-body">Credits before banking</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-cyan-500">
                  <p className="text-cyan-600 text-sm font-semibold font-body">CB After</p>
                  <p className="text-3xl font-extrabold text-cyan-900 mt-2 font-display">
                    {bankingData.find((b: BankingData) => b.year === parseInt(selectedYear))?.cbAfter}
                  </p>
                  <p className="text-xs text-gray-500 mt-2 font-body">Credits after banking</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-500">
                  <p className="text-blue-600 text-sm font-semibold font-body">Applied</p>
                  <p className="text-3xl font-extrabold text-blue-900 mt-2 font-display">
                    {bankingData.find((b: BankingData) => b.year === parseInt(selectedYear))?.applied}
                  </p>
                  <p className="text-xs text-gray-500 mt-2 font-body">Credits applied</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Pooling Section */}
        <div data-animate className="opacity-0" style={{ transitionDelay: '400ms' }}>
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-sky-900 mb-2 font-display">Pooling Ships</h2>
            <p className="text-sky-600 font-body">Combine ships into pools to balance surplus and deficits.</p>
          </div>

          {/* Pool Summary */}
          <div
            className={`bg-white rounded-lg shadow-md p-6 mb-6 border-l-4 ${
              isPoolValid ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p
                  className={`text-sm font-semibold font-body ${
                    isPoolValid ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  Pool Sum Total
                </p>
                <p className={`text-3xl font-extrabold mt-2 font-display ${
                    isPoolValid ? 'text-green-900' : 'text-red-900'
                  }`}
                >
                  {poolSum}
                </p>
              </div>
              <div className="text-right">
                <span
                  className={`px-4 py-2 rounded-lg text-sm font-bold ${
                    isPoolValid
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {isPoolValid ? '✓ Valid Pool' : '✗ Invalid Pool'}
                </span>
              </div>
            </div>
          </div>

          {/* Pooling Table */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-sky-500 to-cyan-500 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold font-display">Ship ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold font-display">Vessel</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold font-display">CB Before</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold font-display">CB After</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold font-display">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {poolShips.map((ship) => (
                    <tr key={ship.shipId} className="hover:bg-sky-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-semibold text-sky-600 font-body">{ship.shipId}</td>
                      <td className="px-6 py-4 text-sm text-gray-700 font-body">Vessel</td>
                      <td className="px-6 py-4 text-sm font-semibold font-body">
                        <span className={ship.cbBefore >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {ship.cbBefore >= 0 ? '+' : ''}{ship.cbBefore}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold font-body">
                        <span className={ship.cbAfter >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {ship.cbAfter >= 0 ? '+' : ''}{ship.cbAfter}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold font-body">
                        <span
                          className={`px-2 py-1 rounded text-xs font-bold ${
                            ship.cbBefore >= 0
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {ship.cbBefore >= 0 ? 'Surplus' : 'Deficit'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Create Pool Button */}
          <div className="bg-gradient-to-r from-sky-100 to-cyan-100 rounded-lg p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-semibold text-sky-900 mb-2 font-display">Create New Pool</h3>
                <p className="text-sky-700 font-body">Combine selected ships to create a compliance pool.</p>
              </div>
              <button
                onClick={() => setShowCreatePoolModal(true)}
                className="bg-sky-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-sky-700 transition-all transform hover:scale-105 whitespace-nowrap font-accent"
              >
                Create Pool
              </button>
            </div>
          </div>

          {/* Created Pools Section */}
          {createdPools.length > 0 && (
            <div className="mt-8">
              <h3 className="text-2xl font-bold text-sky-900 mb-4 font-display">Active Pools</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {createdPools.map((pool) => (
                  <div key={pool.poolId} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-cyan-500">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-lg font-semibold text-sky-900 font-display">{pool.poolId}</h4>
                        <p className="text-sm text-gray-500 font-body">Created: {pool.createdAt}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800">
                        ✓ {pool.status}
                      </span>
                    </div>
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-gray-700 mb-2 font-body">Ships in Pool:</p>
                      <div className="flex flex-wrap gap-2">
                        {pool.shipIds.map((shipId) => (
                          <span key={shipId} className="bg-sky-100 text-sky-800 px-3 py-1 rounded-full text-xs font-semibold">
                            {shipId}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="border-t pt-4">
                      <p className="text-sm font-semibold text-gray-700 font-body">Total CB</p>
                      <p className={`text-2xl font-extrabold font-display ${pool.totalCB >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {pool.totalCB >= 0 ? '+' : ''}{pool.totalCB}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Create Pool Modal */}
          {showCreatePoolModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-gradient-to-r from-sky-500 to-cyan-500 text-white p-6 flex items-center justify-between">
                  <h3 className="text-2xl font-bold font-display">Create New Pool</h3>
                  <button
                    onClick={() => {
                      setShowCreatePoolModal(false);
                      setSelectedShipsForPool([]);
                    }}
                    className="text-white hover:text-gray-200 text-2xl"
                  >
                    ✕
                  </button>
                </div>

                <div className="p-6">
                  <p className="text-gray-700 mb-6 font-body">Select at least 2 ships to create a pool. The pool must have a non-negative total CB.</p>

                  {/* Available Ships Grid */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-sky-900 mb-4 font-display">Available Ships</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {allShips.map((ship) => (
                        <div
                          key={ship.shipId}
                          onClick={() => handleToggleShipSelection(ship.shipId)}
                          className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                            selectedShipsForPool.includes(ship.shipId)
                              ? 'border-sky-500 bg-sky-50'
                              : 'border-gray-300 bg-white hover:border-sky-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={selectedShipsForPool.includes(ship.shipId)}
                              onChange={() => handleToggleShipSelection(ship.shipId)}
                              className="w-5 h-5 text-sky-600 rounded focus:ring-2 focus:ring-sky-500"
                            />
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900 font-body">{ship.shipId}</p>
                              <p className={`text-sm font-semibold ${ship.cbBefore >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                CB: {ship.cbBefore >= 0 ? '+' : ''}{ship.cbBefore}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Selected Ships Summary */}
                  {selectedShipsForPool.length > 0 && (
                    <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="text-sm font-semibold text-blue-900 mb-3 font-display">Pool Summary</h4>
                      <div className="space-y-2">
                        <p className="text-sm font-body">
                          <span className="font-semibold">Selected Ships:</span> {selectedShipsForPool.length}
                        </p>
                        <p className="text-sm font-body">
                          <span className="font-semibold">Total CB:</span>{' '}
                          <span className={`font-bold ${selectedShipsForPool.reduce((sum, shipId) => sum + (allShips.find((s) => s.shipId === shipId)?.cbBefore || 0), 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {selectedShipsForPool.reduce((sum, shipId) => sum + (allShips.find((s) => s.shipId === shipId)?.cbBefore || 0), 0) >= 0 ? '+' : ''}
                            {selectedShipsForPool.reduce((sum, shipId) => sum + (allShips.find((s) => s.shipId === shipId)?.cbBefore || 0), 0)}
                          </span>
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Modal Actions */}
                  <div className="flex gap-3 justify-end">
                    <button
                      onClick={() => {
                        setShowCreatePoolModal(false);
                        setSelectedShipsForPool([]);
                      }}
                      className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all font-accent"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleCreatePool}
                      disabled={selectedShipsForPool.length < 2}
                      className={`px-6 py-2 rounded-lg font-semibold transition-all font-accent ${
                        selectedShipsForPool.length < 2
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-sky-500 text-white hover:bg-sky-600'
                      }`}
                    >
                      Create Pool
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BankingPoolingPage;
