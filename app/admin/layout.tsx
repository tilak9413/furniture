'use client'
import React, { useState } from 'react'
import AdminSidebar from '../components/AdminSidebar';

function Layout({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className="d-flex w-100" style={{ minHeight: '100vh', overflowX: 'hidden' }}>
      
      <AdminSidebar 
        isCollapsed={isCollapsed} 
        toggleSidebar={toggleSidebar} 
      />
      <main 
        className="flex-grow-1 bg-light"
        style={{ 
          transition: 'all 0.3s ease', 
          width: '100%', 
          overflowY: 'auto',
          height: '100vh' 
        }}
      >
        <div className="p-4">
           {children}
        </div>
      </main>
      
    </div>
  )
}

export default Layout