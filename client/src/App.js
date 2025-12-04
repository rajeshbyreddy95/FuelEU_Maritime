import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import RouteAnalysisPage from './pages/RouteAnalysisPage';
import GHGComparisonPage from './pages/GHGComparisonPage';
import BankingPoolingPage from './pages/BankingPoolingPage';
import ComplianceReportingPage from './pages/ComplianceReportingPage';
import LearnMorePage from './pages/LearnMorePage';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <div className="App">
        {/* <Navbar /> */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/route-analysis" element={<RouteAnalysisPage />} />
          <Route path="/ghg-comparison" element={<GHGComparisonPage />} />
          <Route path="/banking-pooling" element={<BankingPoolingPage />} />
          <Route path="/compliance-reporting" element={<ComplianceReportingPage />} />
          <Route path="/learn-more" element={<LearnMorePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
