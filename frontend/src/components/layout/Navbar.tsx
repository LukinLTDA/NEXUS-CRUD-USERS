'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import { FaSignOutAlt, FaCaretRight } from 'react-icons/fa';
import { Navbar as BootstrapNavbar, Nav, Container, Dropdown } from 'react-bootstrap';
import { authApi } from '@/services/api';
import { menuItems } from '@/lib/route';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [accountName, setAccountName] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [showDropdown, setShowDropdown] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        setIsLoading(false);
        setUser(null);
        return;
      }

      loadUserData();
    };

    checkAuth();
  }, [pathname]);

  const loadUserData = async () => {
    try {
      const userData = await authApi.getMe();
      setUser(userData);
      if (userData.accountId) {
        localStorage.setItem('accountId', userData.accountId.toString());
        // Usar o nome da conta retornado pelo backend
        if (userData.accountName) {
          setAccountName(userData.accountName);
        }
      }
    } catch (err) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('accountId');
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleLogout = async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        await authApi.logout(refreshToken);
      }
    } catch (err) {
      console.error('Erro ao fazer logout:', err);
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('accountId');
      router.push('/login');
    }
  };

  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  
  if (isLoading || !token || !user) {
    return null;
  }

  const handleNavigation = (path: string) => {
    setExpanded(false);
    router.push(path);
  };

  return (
    <BootstrapNavbar 
      fixed="top" 
      expand="md" 
      expanded={expanded}
      onToggle={setExpanded}
      className="shadow" 
      style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)' }}
    >
      <Container fluid>
        <BootstrapNavbar.Brand className="d-flex align-items-center me-auto">
          {/* Brand Mark - funciona como hamburguer em mobile */}
          <div 
            className="d-md-none"
            onClick={() => setExpanded(!expanded)}
            style={{ cursor: 'pointer' }}
            aria-controls="basic-navbar-nav"
            aria-expanded={expanded}
          >
            <Image 
              src="/images/BRAND-MARK-NEXUS-TECHNIUM.png" 
              alt="Menu" 
              width={50}
              height={40}
              style={{ objectFit: 'contain' }}
            />
          </div>
          {/* Brand Mark - visível apenas em desktop (não clicável) */}
          <div className="d-none d-md-block">
            <Image 
              src="/images/BRAND-MARK-NEXUS-TECHNIUM.png" 
              alt="Nexus Vision" 
              width={50}
              height={40}
              style={{ objectFit: 'contain' }}
            />
          </div>
          <div className="ms-2">
            <Image 
              src="/images/NEXUS-VISION.svg" 
              alt="Nexus Vision" 
              width={250} 
              height={40}
              className="navbar-logo-text"
              style={{ objectFit: 'contain' }}
            />
          </div>
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          {/* Menu items - visíveis apenas em mobile */}
          <Nav className="d-md-none mb-3 mt-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path;
              return (
                <Nav.Link
                  key={item.path}
                  onClick={() => handleNavigation(item.path)}
                  className="d-flex align-items-center"
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '0.375rem',
                    color: isActive ? '#0d6efd' : '#495057',
                    backgroundColor: isActive ? '#e7f1ff' : 'transparent',
                    fontWeight: isActive ? '600' : '400',
                  }}
                >
                  <Icon className="me-2" style={{ fontSize: '18px' }} />
                  <span>{item.label}</span>
                </Nav.Link>
              );
            })}
            <hr className="my-2" />
          </Nav>

          <Nav className="ms-auto align-items-center">
            <Dropdown align="end" show={showDropdown} onToggle={setShowDropdown}>
              <Dropdown.Toggle 
                variant="link"
                className="text-decoration-none p-0 d-flex align-items-center user-dropdown-toggle"
                style={{ 
                  border: 'none',
                  background: 'transparent',
                  boxShadow: 'none'
                }}
              >
                <div className="d-flex align-items-center">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
                    style={{ 
                      width: '40px', 
                      height: '40px', 
                      backgroundColor: '#0d6efd',
                      fontSize: '16px'
                    }}
                  >
                    {getInitials(user.name)}
                  </div>
                  <div className="ms-2 text-start">
                    <div className="fw-semibold text-dark" style={{ fontSize: '18px', lineHeight: '1.2' }}>
                      {user.name}
                    </div>
                    <div className="text-muted" style={{ fontSize: '16px', lineHeight: '1.2' }}>
                      {accountName || 'Empresa'}
                    </div>
                  </div>
                  <FaCaretRight 
                    className="ms-2 text-muted" 
                    style={{ 
                      fontSize: '12px',
                      transform: showDropdown ? 'rotate(90deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease'
                    }} 
                  />
                </div>
              </Dropdown.Toggle>
              <Dropdown.Menu align="end">
                <Dropdown.Item onClick={handleLogout}>
                  <FaSignOutAlt className="me-2" /> Sair
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

