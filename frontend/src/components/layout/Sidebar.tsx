'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Nav } from 'react-bootstrap';
import { menuItems } from '@/lib/route';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    setIsAuthenticated(!!token && pathname !== '/login');
  }, [pathname]);

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div
      className="d-none d-md-block"
      style={{
        position: 'fixed',
        left: 0,
        top: '56px',
        width: '250px',
        height: 'calc(100vh - 56px)',
        backgroundColor: '#f8f9fa',
        borderRight: '1px solid #dee2e6',
        padding: '1rem 0',
        overflowY: 'auto',
        zIndex: 1000,
      }}
    >
      <Nav className="flex-column px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;
          
          return (
            <Nav.Link
              key={item.path}
              onClick={() => handleNavigation(item.path)}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem 1rem',
                marginTop: '0.25rem',
                marginBottom: '0.25rem',
                borderRadius: '0.375rem',
                color: isActive ? '#0d6efd' : '#495057',
                backgroundColor: isActive ? '#e7f1ff' : 'transparent',
                cursor: 'pointer',
                fontWeight: isActive ? '600' : '400',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = '#e9ecef';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <Icon className="me-2" style={{ fontSize: '18px' }} />
              <span>{item.label}</span>
            </Nav.Link>
          );
        })}
      </Nav>
    </div>
  );
}
