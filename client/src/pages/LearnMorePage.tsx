import React, { useRef, useEffect, useState } from 'react';

const LearnMorePage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<string>('what-is');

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

  const sections = [
    { id: 'what-is', title: 'What is FuelEU Maritime?' },
    { id: 'key-concepts', title: 'Key Concepts' },
    { id: 'ghg-calculation', title: 'How GHG Intensity Is Calculated' },
    { id: 'fuel-specific', title: 'Fuel-Specific Notes' },
    { id: 'compliance', title: 'Compliance Balance' },
    { id: 'extra-eea', title: 'Special Cases: Extra-EEA Voyages' },
    { id: 'technology', title: 'Technology Adjustments' },
    { id: 'flexibility', title: 'Flexibility Mechanisms' },
    { id: 'why-matters', title: 'Why This Matters for Ship Operators' },
  ];

  return (
    <div ref={pageRef} className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-sky-600 to-cyan-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold mb-4 font-display">
            Learn More: FuelEU Maritime Overview
          </h1>
          <p className="text-xl text-sky-100 font-body">
            Understanding the FuelEU Maritime Regulation and How It Impacts Your Operations
          </p>
          <p className="text-sm text-sky-200 mt-4 font-body">
            Based on: Report on calculation methodologies under Regulation (EU) 2023/1805 (ESSF – SAPS WS1, May 2025)
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 bg-white rounded-lg shadow-md p-6">
              <h3 className="font-bold text-sky-900 mb-4 font-display">Sections</h3>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => {
                      setActiveSection(section.id);
                      document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all text-sm font-body ${
                      activeSection === section.id
                        ? 'bg-sky-100 text-sky-900 font-semibold'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {section.title}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-12">
            {/* Section 1: What is FuelEU Maritime? */}
            <div id="what-is" className="bg-white rounded-lg shadow-md p-8 border-l-4 border-sky-500">
              <h2 className="text-3xl font-bold text-sky-900 mb-6 font-display">What is FuelEU Maritime?</h2>
              <div className="space-y-4 text-gray-700 font-body">
                <p>
                  FuelEU Maritime is a European Union regulation designed to reduce greenhouse gas (GHG) emissions from
                  maritime transport. It requires ship operators to gradually lower the carbon intensity of the fuels they
                  use, pushing the industry toward renewable and low-carbon alternatives.
                </p>
                <div className="bg-sky-50 border-l-4 border-sky-400 p-4 rounded">
                  <h4 className="font-semibold text-sky-900 mb-2">The Core Goal</h4>
                  <p>
                    By 2050, maritime transport should achieve climate neutrality. This regulation is the first step,
                    starting with requirements to use fuels with lower carbon footprints.
                  </p>
                </div>
                <h4 className="font-semibold text-sky-900 mt-6">Well-to-Wake (WtW) Emissions</h4>
                <p>
                  FuelEU Maritime measures the complete lifecycle of fuel emissions—from production (Well-to-Tank or WtT)
                  through to combustion on the ship (Tank-to-Wake or TtW). This comprehensive approach ensures you can't just
                  shift emissions elsewhere; you must reduce them at every stage.
                </p>
              </div>
            </div>

            {/* Section 2: Key Concepts */}
            <div id="key-concepts" className="bg-white rounded-lg shadow-md p-8 border-l-4 border-cyan-500">
              <h2 className="text-3xl font-bold text-sky-900 mb-6 font-display">Key Concepts</h2>
              <div className="space-y-6 font-body">
                <div className="border-b pb-4">
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">🔬 GHG Intensity</h3>
                  <p className="text-gray-700">
                    The amount of CO₂ equivalent emissions produced per unit of energy (measured in grams per megajoule). It
                    combines both WtT (production) and TtW (combustion) emissions. Lower intensity = better for the environment
                    and your compliance.
                  </p>
                </div>

                <div className="border-b pb-4">
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">⚖️ Compliance Balance</h3>
                  <p className="text-gray-700">
                    Each year, your ship's actual GHG intensity is compared to a required target. If you emit less than required,
                    you have a surplus (credit). If you emit more, you have a deficit (debt). The balance determines if you're
                    compliant or face penalties.
                  </p>
                </div>

                <div className="border-b pb-4">
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">✅ Proof of Sustainability (PoS)</h3>
                  <p className="text-gray-700">
                    Documentation proving your fuel meets sustainability criteria. Important for renewable fuels to verify they
                    don't drive deforestation or harm food production. E-value is a mechanism that recognizes the sustainability
                    benefit through reduced GHG intensity requirements.
                  </p>
                </div>

                <div className="border-b pb-4">
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">💨 Slip Emissions</h3>
                  <p className="text-gray-700">
                    Unburned methane that escapes from LNG engines. These emissions are counted in the GHG intensity calculation
                    to prevent operators from simply switching to LNG without addressing slip emissions.
                  </p>
                </div>

                <div className="border-b pb-4">
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">🗺️ Intra-EEA vs. Extra-EEA Voyages</h3>
                  <p className="text-gray-700">
                    <strong>Intra-EEA:</strong> Voyages entirely within EU/EEA waters—100% of emissions count.
                    <br />
                    <strong>Extra-EEA:</strong> Voyages departing from or arriving at EU/EEA ports but traveling outside—50% of
                    emissions count (50% rule).
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">🔥 Lower Calorific Value (LCV)</h3>
                  <p className="text-gray-700">
                    The amount of energy released when fuel is burned. Different fuels have different LCV values. The regulation
                    uses standardized LCV values to ensure fair comparison across fuel types.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3: GHG Intensity Calculation */}
            <div id="ghg-calculation" className="bg-white rounded-lg shadow-md p-8 border-l-4 border-green-500">
              <h2 className="text-3xl font-bold text-sky-900 mb-6 font-display">How GHG Intensity Is Calculated</h2>
              <div className="space-y-4 text-gray-700 font-body">
                <p className="text-lg font-semibold text-sky-900">The Simple Explanation</p>
                <p>
                  GHG intensity measures how much carbon your fuel produces per unit of energy. Think of it like fuel economy: the
                  lower your emissions per megajoule of fuel used, the better.
                </p>

                <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded mt-4">
                  <p className="font-semibold text-green-900">What You Need to Know:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1 text-green-800">
                    <li>Well-to-Tank (WtT): Emissions from producing and transporting the fuel</li>
                    <li>Tank-to-Wake (TtW): Emissions from burning the fuel on your ship</li>
                    <li>Slip Emissions: For LNG, unburned methane is included</li>
                  </ul>
                </div>

                <h3 className="font-semibold text-sky-900 mt-6">Default Factors</h3>
                <p>
                  The EU provides standard emission factors for common fuels (HFO, MDO, MGO, LNG, etc.). These factors already
                  include both WtT and TtW emissions, making calculations simpler. You can use these defaults or provide your own
                  data if it's more accurate.
                </p>

                <h3 className="font-semibold text-sky-900 mt-6">How It Works in Practice</h3>
                <p>
                  1. <strong>Measure fuel consumption</strong> on your ship during the reporting year<br />
                  2. <strong>Apply GHG intensity factors</strong> for each fuel type used<br />
                  3. <strong>Calculate total emissions</strong> in CO₂ equivalent<br />
                  4. <strong>Divide by total energy</strong> (calculated from fuel consumed × LCV) to get final intensity<br />
                </p>

                <div className="bg-blue-50 p-4 rounded mt-4 border-l-4 border-blue-400">
                  <p className="text-sm">
                    <strong>Example:</strong> If your ship burned 100 tonnes of HFO (GHG intensity ~90 gCO₂e/MJ) with a voyage
                    spanning 10,000 MJ of energy, your ship's GHG intensity for that voyage would be approximately the weighted
                    average of the fuels used.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 4: Fuel-Specific Notes */}
            <div id="fuel-specific" className="bg-white rounded-lg shadow-md p-8 border-l-4 border-orange-500">
              <h2 className="text-3xl font-bold text-sky-900 mb-6 font-display">Fuel-Specific Notes</h2>
              <div className="space-y-6 font-body">
                <div className="border-b pb-4">
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">⛽ Fossil Fuels (HFO, MDO, MGO, LNG)</h3>
                  <p className="text-gray-700">
                    These have fixed GHG intensity values set by the EU. HFO (Heavy Fuel Oil) has the highest intensity (~90-95
                    gCO₂e/MJ), while LNG is lower but includes slip emissions. These fuels do not benefit from the E-value
                    mechanism.
                  </p>
                </div>

                <div className="border-b pb-4">
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">🌱 Biofuels & Renewable Fuels</h3>
                  <p className="text-gray-700">
                    Fuels derived from waste, residues, or sustainably-grown biomass. They typically have much lower GHG
                    intensity. You'll need Proof of Sustainability (PoS) documentation. The E-value mechanism may allow you to
                    count them at an even lower intensity than their measured value, recognizing their environmental benefit.
                  </p>
                </div>

                <div className="border-b pb-4">
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">⚡ RFNBOs (Renewable Fuels of Non-Biological Origin)</h3>
                  <p className="text-gray-700">
                    Fuels produced from renewable electricity (e-fuels, green hydrogen, etc.). These have zero or near-zero GHG
                    intensity by design and qualify for E-value benefits. They're the future of sustainable shipping.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">🔌 Electricity at Berth (OPS - Onshore Power Supply)</h3>
                  <p className="text-gray-700">
                    When your ship plugs into shore power while docked, the electricity is counted with zero GHG intensity. This
                    is an excellent way to improve your annual average intensity, especially for frequently-visited ports.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 5: Compliance Balance */}
            <div id="compliance" className="bg-white rounded-lg shadow-md p-8 border-l-4 border-red-500">
              <h2 className="text-3xl font-bold text-sky-900 mb-6 font-display">Compliance Balance</h2>
              <div className="space-y-4 text-gray-700 font-body">
                <p>
                  Each year, your ship's actual GHG intensity is compared against a declining required target. The difference
                  determines your compliance status.
                </p>

                <div className="grid grid-cols-2 gap-4 my-6">
                  <div className="bg-green-50 p-4 rounded border-l-4 border-green-500">
                    <h4 className="font-semibold text-green-900 mb-2">✓ Surplus (Compliant)</h4>
                    <p className="text-sm">
                      Your ship emitted less than the target. You earn credits that can be banked for future years or shared with
                      other ships in your pool.
                    </p>
                  </div>
                  <div className="bg-red-50 p-4 rounded border-l-4 border-red-500">
                    <h4 className="font-semibold text-red-900 mb-2">✗ Deficit (Non-Compliant)</h4>
                    <p className="text-sm">
                      Your ship emitted more than the target. You can cover this with banked credits, pool sharing, or face a
                      financial penalty.
                    </p>
                  </div>
                </div>

                <h3 className="font-semibold text-sky-900 mt-6">Annual Calculation</h3>
                <p>
                  Every calendar year, your ship's compliance is assessed independently. The targets decrease each year, making
                  it progressively harder to stay compliant without switching to lower-carbon fuels.
                </p>

                <h3 className="font-semibold text-sky-900 mt-6">Financial Penalties</h3>
                <p>
                  If you can't cover your deficit using flexibility mechanisms (banking, borrowing, pooling), you face a
                  financial penalty. The penalty is calculated per tonne of CO₂ equivalent you exceed the target by, making it
                  expensive to ignore compliance.
                </p>
              </div>
            </div>

            {/* Section 6: Extra-EEA Voyages */}
            <div id="extra-eea" className="bg-white rounded-lg shadow-md p-8 border-l-4 border-purple-500">
              <h2 className="text-3xl font-bold text-sky-900 mb-6 font-display">Special Cases: Extra-EEA Voyages</h2>
              <div className="space-y-4 text-gray-700 font-body">
                <h3 className="font-semibold text-sky-900">The 50% Rule</h3>
                <p>
                  For voyages that depart from or arrive at an EU/EEA port but travel outside EU/EEA waters, only 50% of the
                  emissions count toward your compliance balance. This recognizes the challenges of operating on international
                  routes.
                </p>

                <h3 className="font-semibold text-sky-900 mt-6">Exemptions</h3>
                <p>
                  Certain voyages may be fully or partially exempt from FuelEU requirements:
                </p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>
                    <strong>Outermost regions:</strong> Voyages to remote EU territories may have reduced compliance requirements
                  </li>
                  <li>
                    <strong>Small islands:</strong> Limited exemptions for vessels regularly serving small island communities
                  </li>
                  <li>
                    <strong>Transfer ports:</strong> Temporary exemptions may apply for vessels under specific circumstances
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 7: Technology Adjustments */}
            <div id="technology" className="bg-white rounded-lg shadow-md p-8 border-l-4 border-indigo-500">
              <h2 className="text-3xl font-bold text-sky-900 mb-6 font-display">Technology Adjustments</h2>
              <div className="space-y-6 font-body">
                <div className="border-b pb-4">
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">🪁 Wind-Assisted Propulsion</h3>
                  <p className="text-gray-700">
                    Ships using wind assistance (sails, kites, rotors) can receive reward factors that reduce their effective GHG
                    intensity. This incentivizes investment in wind technology. The reduction is based on documented fuel savings
                    from wind assistance.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">🔌 Zero-Emission Technology at Berth</h3>
                  <p className="text-gray-700">
                    <strong>Onshore Power Supply (OPS):</strong> Counted as zero GHG intensity
                  </p>
                  <p className="text-gray-700 mt-2">
                    <strong>Fuel cells & batteries:</strong> When powered by renewable sources, counted as zero or near-zero
                    emissions
                  </p>
                  <p className="text-gray-700 mt-2">
                    These technologies are heavily rewarded because they eliminate emissions during port operations, where air
                    quality matters most for nearby communities.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 8: Flexibility Mechanisms */}
            <div id="flexibility" className="bg-white rounded-lg shadow-md p-8 border-l-4 border-teal-500">
              <h2 className="text-3xl font-bold text-sky-900 mb-6 font-display">Flexibility Mechanisms</h2>
              <div className="space-y-6 font-body">
                <div className="bg-teal-50 p-4 rounded border-l-4 border-teal-400">
                  <p className="font-semibold text-teal-900 mb-4">
                    Three ways to manage deficits and maximize surpluses:
                  </p>
                </div>

                <div className="border-b pb-4">
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">🏦 Banking</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Store surplus credits from one year to use in future years</li>
                    <li>Useful when you invest in cleaner fuel today but need time to recoup costs</li>
                    <li>Credits don't expire—you can accumulate them for years</li>
                    <li>Allows you to spread compliance efforts over time</li>
                  </ul>
                </div>

                <div className="border-b pb-4">
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">📊 Borrowing</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Borrow credits from your future-year allowance (limited amount)</li>
                    <li>Provides temporary relief during transition years</li>
                    <li>Subject to caps—you can't borrow unlimited credits</li>
                    <li>Must repay by producing surplus credits in future years</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-lg text-sky-900 mb-2">🤝 Pooling</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Combine your ship's emissions with other ships you operate or cooperate with</li>
                    <li>Allows surpluses from efficient ships to offset deficits from less efficient ships</li>
                    <li>Useful for operators with mixed fleets (tankers, bulk carriers, containers)</li>
                    <li>Can include vessels from partner companies with formal agreements</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 9: Why This Matters */}
            <div id="why-matters" className="bg-white rounded-lg shadow-md p-8 border-l-4 border-pink-500">
              <h2 className="text-3xl font-bold text-sky-900 mb-6 font-display">Why This Matters for Ship Operators</h2>
              <div className="space-y-4 font-body">
                <div className="bg-pink-50 p-4 rounded border-l-4 border-pink-400 mb-4">
                  <p className="text-sm text-gray-700">
                    FuelEU Maritime directly impacts your operations, fuel choices, voyage planning, and costs. Understanding how
                    it works helps you stay compliant and competitive.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border rounded p-4">
                    <h4 className="font-semibold text-sky-900 mb-2">⛽ Fuel Choice Matters</h4>
                    <p className="text-sm text-gray-700">
                      Switching to renewable or low-carbon fuels isn't optional—it's the most direct way to meet targets. The
                      cost premium today is worth avoiding penalties tomorrow.
                    </p>
                  </div>

                  <div className="border rounded p-4">
                    <h4 className="font-semibold text-sky-900 mb-2">🗺️ Voyage Planning Changes</h4>
                    <p className="text-sm text-gray-700">
                      Port selection, speed optimization, and route planning all affect emissions. Ports with OPS (onshore power)
                      become more valuable.
                    </p>
                  </div>

                  <div className="border rounded p-4">
                    <h4 className="font-semibold text-sky-900 mb-2">💰 Penalties Are Real</h4>
                    <p className="text-sm text-gray-700">
                      Non-compliance means financial penalties that can reach thousands of euros per ship per year. Compliance
                      isn't expensive compared to penalties.
                    </p>
                  </div>

                  <div className="border rounded p-4">
                    <h4 className="font-semibold text-sky-900 mb-2">📋 Documentation Matters</h4>
                    <p className="text-sm text-gray-700">
                      High-quality Proof of Sustainability and fuel consumption records are essential. Poor documentation can
                      lead to disputes and penalties.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-sky-600 to-cyan-600 text-white rounded-lg shadow-md p-8 mt-12">
              <h3 className="text-2xl font-bold mb-4 font-display">Ready to Take Action?</h3>
              <p className="mb-6 font-body">
                Use the FuelEU Maritime compliance tools to track your GHG intensity, manage your compliance balance, and
                optimize your fleet's environmental performance.
              </p>
              <div className="flex gap-4 flex-wrap">
                <a
                  href="/routes"
                  className="bg-white text-sky-600 px-6 py-2 rounded-lg font-semibold hover:bg-sky-50 transition-all"
                >
                  Route Analysis
                </a>
                <a
                  href="/ghg-comparison"
                  className="bg-white text-sky-600 px-6 py-2 rounded-lg font-semibold hover:bg-sky-50 transition-all"
                >
                  GHG Comparison
                </a>
                <a
                  href="/banking-pooling"
                  className="bg-white text-sky-600 px-6 py-2 rounded-lg font-semibold hover:bg-sky-50 transition-all"
                >
                  Banking & Pooling
                </a>
                <a
                  href="/compliance-reporting"
                  className="bg-white text-sky-600 px-6 py-2 rounded-lg font-semibold hover:bg-sky-50 transition-all"
                >
                  Compliance Reporting
                </a>
              </div>
            </div>

            {/* Footer Note */}
            <div className="bg-gray-50 rounded-lg p-6 mt-8 border-l-4 border-gray-400">
              <p className="text-sm text-gray-600 font-body">
                <strong>Document Reference:</strong> This page is based on the "Report on calculation methodologies under
                Regulation (EU) 2023/1805" (ESSF – SAPS WS1, May 2025). For the complete regulatory text and detailed technical
                specifications, please consult the official EU regulation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearnMorePage;
