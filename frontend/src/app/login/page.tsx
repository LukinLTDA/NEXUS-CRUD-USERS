'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { authApi } from '@/services/api';
import Link from 'next/link';
import { Card, Form, Button, Container, Alert, Row, Col, InputGroup } from 'react-bootstrap';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await authApi.login(formData);
      
      localStorage.setItem('accessToken', response.accessToken);
      localStorage.setItem('refreshToken', response.refreshToken);
      localStorage.setItem('accountId', response.user.accountId.toString());
      
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Email ou senha inválidos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="position-relative min-vh-100" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Fundo fixo com a imagem */}
      <div className="fixed-bg">
        <div 
          className="position-absolute" 
          style={{ 
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 0 
          }}
        >
          <img 
            src="/images/PLANETA.png" 
            alt="Planeta" 
            className="w-100 h-100"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center'
            }}
          />
        </div>

        {/* Background overlay com gradiente radial */}
        <div 
          className="position-absolute" 
          style={{
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 5,
            backgroundImage: 'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.23) 0%, rgba(255, 255, 255, 0.06) 40%, rgba(0, 0, 0, 0.15) 80%, transparent 100%)',
            backgroundSize: '100% 100%',
            backgroundRepeat: 'no-repeat',
            backgroundColor: 'rgba(229, 231, 235, 0.85)'
          }}
        />

        {/* Triângulo diagonal dividindo a tela */}
        <div className="diagonal-triangle" />
      </div>

      {/* Brand Mark no canto superior esquerdo */}
      <div
        className="brand-mark-container"
        style={{
          position: 'fixed',
          top: '0.5rem',
          left: '0.5rem',
          zIndex: 10001
        }}
      >
        <img
          src="/images/BRAND-MARK-NEXUS-TECHNIUM.png"
          alt="NEXUS TECHNIUM Brand Mark"
          className="brand-mark-logo"
          style={{ objectFit: 'contain' }}
        />
      </div>

      {/* Conteúdo da página - Layout de duas colunas */}
      <Container fluid className="min-vh-100" style={{ position: 'relative', zIndex: 10 }}>
        <Row className="min-vh-100 g-0 justify-content-center">
          {/* Coluna esquerda - Logo SVG */}
          <Col xs={12} lg={6} xl={6} className="d-flex align-items-center justify-content-center p-lg-4">
            <div className="w-100 d-flex align-items-center justify-content-center technium-logo-container">
              <img
                src="/images/TECNHIUM-SOLUTIONS.svg"
                alt="Technium Solutions"
                className="technium-logo"
                style={{ 
                  width: 'auto',
                  height: 'auto', 
                  objectFit: 'contain'
                }}
              />
            </div>
          </Col>

          {/* Coluna direita - Formulário de Login */}
          <Col xs={12} lg={5} xl={4} className="d-flex align-items-center justify-content-center p-lg-5">
            <div className="w-100" style={{ maxWidth: '450px' }}>
              <Card className="shadow login-card" style={{ backgroundColor: 'rgba(231, 231, 231, 0.57)' }}>
                <Card.Body 
                  className="p-3 p-sm-4 p-md-5 d-flex flex-column justify-content-between login-card-body"
                >
                  <div>
                    <div className="text-center mb-4 mb-md-5">
                      <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
                        <Image 
                          src="/images/NEXUS-VISION.svg" 
                          alt="Nexus Vision" 
                          width={400} 
                          height={60}
                          style={{ objectFit: 'contain' }}
                        />
                      </div>
                      <p className="text-muted mb-0" style={{ fontSize: 'clamp(0.875rem, 2vw, 1rem)' }}>Faça login em sua conta</p>
                    </div>

                    {error && (
                      <Alert variant="danger" className="mb-4">
                        {error}
                      </Alert>
                    )}

                    <Form onSubmit={handleSubmit}>
                      <Form.Group className="mb-3 mb-md-4">
                        <Form.Label className="mb-2" style={{ fontWeight: '500', fontSize: 'clamp(0.875rem, 2vw, 0.95rem)' }}>Email</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="seu@email.com"
                          style={{ padding: 'clamp(0.625rem, 2vw, 0.75rem)', fontSize: 'clamp(0.875rem, 2vw, 1rem)' }}
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-3 mb-md-4">
                        <Form.Label className="mb-2" style={{ fontWeight: '500', fontSize: 'clamp(0.875rem, 2vw, 0.95rem)' }}>Senha</Form.Label>
                        <InputGroup>
                          <Form.Control
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Sua senha"
                            style={{ padding: 'clamp(0.625rem, 2vw, 0.75rem)', fontSize: 'clamp(0.875rem, 2vw, 1rem)' }}
                            required
                          />
                          <Button
                            variant="outline-secondary"
                            onClick={() => setShowPassword((v) => !v)}
                            aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                            style={{ padding: 'clamp(0.625rem, 2vw, 0.75rem)', border: '1px solid rgba(10, 51, 187, 0.14)', boxShadow: 'none' }}
                          >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                          </Button>
                        </InputGroup>
                      </Form.Group>

                      <Button
                        variant="primary"
                        type="submit"
                        className="w-100 mb-3 mb-md-4"
                        disabled={loading}
                        style={{ 
                          padding: 'clamp(0.625rem, 2vw, 0.75rem)',
                          fontSize: 'clamp(0.875rem, 2vw, 1rem)',
                          fontWeight: '500',
                          background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #2563eb 100%)',
                          border: 'none',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #3b82f6 100%)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #2563eb 100%)';
                        }}
                      >
                        {loading ? 'Entrando...' : 'Entrar'}
                      </Button>
                    </Form>
                  </div>

                  <div className="text-center mt-auto pt-2 pt-md-3">
                    <p className="mb-0" style={{ fontSize: 'clamp(0.875rem, 2vw, 0.95rem)' }}>
                      Fale conosco!{' '}
                      <Link 
                        href="https://wa.me/5581997438893/?text=Olá%2C%20gostaria%20de%20falar%20com%20vocês%20sobre%20o%20Nexus%20Vision." 
                        target="_blank"
                        className="text-decoration-none" 
                        style={{ 
                          fontWeight: '500',
                          background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #2563eb 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                          transition: 'all 0.3s ease'
                        } as React.CSSProperties}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #3b82f6 100%)';
                          e.currentTarget.style.webkitBackgroundClip = 'text';
                          e.currentTarget.style.webkitTextFillColor = 'transparent';
                          e.currentTarget.style.backgroundClip = 'text';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #2563eb 100%)';
                          e.currentTarget.style.webkitBackgroundClip = 'text';
                          e.currentTarget.style.webkitTextFillColor = 'transparent';
                          e.currentTarget.style.backgroundClip = 'text';
                        }}
                      >
                        (81) 99743-8893
                      </Link>
                    </p>
                  </div>
                </Card.Body>
              </Card>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
