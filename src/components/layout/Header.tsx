import React from 'react';
import { Menu, Bell, User, Search } from 'lucide-react';
import './Header.css';

interface HeaderProps {
    toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
    return (
        <header className="header glass-panel">
            <div className="header-left">
                <button className="menu-btn" onClick={toggleSidebar}>
                    <Menu size={24} />
                </button>

                <div className="search-bar">
                    <Search size={18} className="search-icon" />
                    <input type="text" placeholder="Search transactions, invoices, or reports..." />
                </div>
            </div>

            <div className="header-right">
                <button className="icon-btn notification-btn">
                    <Bell size={20} />
                    <span className="notification-dot"></span>
                </button>
                <div className="user-profile">
                    <div className="avatar">
                        <User size={18} />
                    </div>
                    <span className="user-name">Jane Doe</span>
                </div>
            </div>
        </header>
    );
};

export default Header;
