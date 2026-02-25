import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    BarChart3,
    ArrowLeftRight,
    FileText,
    Calculator,
    Package,
    X
} from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
    isOpen: boolean;
    toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
    const navItems = [
        { path: '/', label: 'Dashboard', icon: <BarChart3 size={20} /> },
        { path: '/transactions', label: 'Transactions', icon: <ArrowLeftRight size={20} /> },
        { path: '/invoices', label: 'Invoices', icon: <FileText size={20} /> },
        { path: '/tax', label: 'Tax & Compliance', icon: <Calculator size={20} /> },
        { path: '/inventory', label: 'Inventory', icon: <Package size={20} /> },
    ];

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div className="sidebar-overlay" onClick={toggleSidebar}></div>
            )}

            <aside className={`sidebar glass-panel ${isOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <div className="logo-container">
                        <div className="logo-icon">Q</div>
                        <span className="logo-text">QuickieBooks</span>
                    </div>
                    <button className="mobile-close" onClick={toggleSidebar}>
                        <X size={24} />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
