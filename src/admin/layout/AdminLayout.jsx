import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../sidebar/Sidebar';

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const adminToken = localStorage.getItem('adminToken');
    if (!adminToken) {
      navigate('/admin/login', { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#0f172a',
      overflow: 'hidden'
    }}>

      <Sidebar />

      <div style={{
        flex: 1,
        marginLeft: isMobile ? '0px' : '250px',
        marginTop: isMobile ? '65px' : '0px',
        overflowY: 'auto',
        overflowX: 'hidden',
        backgroundColor: '#0f172a',
      }}>
        {children}
      </div>

    </div>
  );
};

export default AdminLayout;