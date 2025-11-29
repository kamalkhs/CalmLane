import React, { useState } from 'react';
import TopNav from './TopNav';
import Sidebar from './Sidebar';

const MainLayout = ({ children }) => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    return (
        <div className="enterprise-layout">
            <TopNav onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)} />
            <Sidebar collapsed={sidebarCollapsed} />
            <div className="main-content">
                {children}
            </div>
        </div>
    );
};

export default MainLayout;
