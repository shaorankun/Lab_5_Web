import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UserProfile from './components/UserProfile';
import Part3Demo from './components/Part3Demo';
import Part4Demo from './components/Part4Demo'; // Import Part 4

// Ex 2.3: Lazy load Dashboard
const Dashboard = lazy(() => import('./components/Dashboard'));

const App = () => {
    return (
        <Router>
            <nav style={{ padding: '15px', background: '#f0f0f0', borderBottom: '1px solid #ddd' }}>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <Link to="/">Part 1: State</Link>
                    <Link to="/dashboard">Part 2: Performance</Link>
                    <Link to="/part3">Part 3: Patterns</Link>
                    <Link to="/part4" style={{ fontWeight: 'bold', color: 'blue' }}>Part 4: Testing & Errors</Link>
                </div>
            </nav>

            <div className="main-content">
                <Suspense fallback={<div style={{ padding: '20px' }}>Loading...</div>}>
                    <Routes>
                        <Route path="/" element={<UserProfile userId={1} />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/part3" element={<Part3Demo />} />
                        <Route path="/part4" element={<Part4Demo />} />
                    </Routes>
                </Suspense>
            </div>
        </Router>
    );
};

export default App;