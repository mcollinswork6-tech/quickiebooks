import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Invoices from './pages/Invoices';
import Tax from './pages/Tax';
import Inventory from './pages/Inventory';

const App = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    return (
        <Router>
            <div className="app-container">
                <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

                <div className="main-content">
                    <Header toggleSidebar={toggleSidebar} />

                    <main className="page-container animate-fade-in">
                        <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/transactions" element={<Transactions />} />
                            <Route path="/invoices" element={<Invoices />} />
                            <Route path="/tax" element={<Tax />} />
                            <Route path="/inventory" element={<Inventory />} />
                        </Routes>
                    </main>
                </div>
            </div>
        </Router>
    );
};

export default App;
