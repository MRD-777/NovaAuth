import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Server } from 'lucide-react';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';
import SEO from '../components/home/SEO';
import ApiEndpoint from '../components/api/ApiEndpoint';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const ParticleBackground = lazy(() => import('../components/home/ParticleBackground'));

gsap.registerPlugin(ScrollTrigger);

const endpoints = [
  // Authentication
  {
    id: 'auth-register',
    method: 'POST',
    path: '/api/auth/register',
    title: 'Register User',
    desc: 'Create a new user account. Triggers a verification email if enabled.',
    params: [
      { name: 'name', type: 'string', required: true, desc: 'Full name' },
      { name: 'userName', type: 'string', required: true, desc: 'Unique username' },
      { name: 'email', type: 'string', required: true, desc: 'Valid email address' },
      { name: 'password', type: 'string', required: true, desc: 'Strong password (8+ chars, 1 upper, 1 lower, 1 number, 1 special)' }
    ],
    response: {
      status: "success",
      message: "User registered successfully.",
      data: {
        _id: "507f1f77bcf86cd799439011",
        name: "Mohammed Ahmed",
        email: "mohammed@example.com",
        role: "user",
        createdAt: "2025-11-14T10:00:00.000Z"
      }
    }
  },
  {
    id: 'auth-send-otp',
    method: 'POST',
    path: '/api/auth/send-otp',
    title: 'Send OTP',
    desc: 'Send a One-Time Password to the user email for verification.',
    params: [
      { name: 'email', type: 'string', required: true, desc: 'User email address' }
    ],
    response: {
      status: "success",
      message: "OTP sent successfully to your email"
    }
  },
  {
    id: 'auth-verify-otp',
    method: 'POST',
    path: '/api/auth/verify-otp',
    title: 'Verify OTP',
    desc: 'Verify the email address using the OTP sent.',
    params: [
      { name: 'email', type: 'string', required: true, desc: 'User email address' },
      { name: 'otp', type: 'string', required: true, desc: '6-digit OTP code' }
    ],
    response: {
      status: "success",
      message: "Email verified successfully",
      isVerified: true
    }
  },
  {
    id: 'auth-login',
    method: 'POST',
    path: '/api/auth/login',
    title: 'Login',
    desc: 'Authenticate user and receive access/refresh tokens via HTTP-only cookies.',
    params: [
      { name: 'email', type: 'string', required: true, desc: 'User email address' },
      { name: 'password', type: 'string', required: true, desc: 'User password' }
    ],
    response: {
      id: "507f1f77bcf86cd799439011",
      status: "success",
      message: "Login successful"
    }
  },
  {
    id: 'auth-refresh',
    method: 'POST',
    path: '/api/auth/refresh-token',
    title: 'Refresh Token',
    desc: 'Get a new access token using the refresh token cookie.',
    params: [],
    response: {
      status: "success",
      message: "Token refreshed successfully",
      accessToken: "eyJhbGciOiJIUzI1NiIs..."
    }
  },
  {
    id: 'auth-logout',
    method: 'POST',
    path: '/api/auth/log-out',
    title: 'Logout',
    desc: 'Clear authentication cookies and invalidate refresh token.',
    params: [],
    response: {
      status: "success",
      message: "Logout successful"
    }
  },
  {
    id: 'auth-verify-token',
    method: 'GET',
    path: '/api/auth/verifyToken',
    title: 'Verify Token',
    desc: 'Check if the current access token is valid and get user info.',
    params: [],
    response: {
      status: "success",
      data: {
        user: {
          _id: "507f1f77bcf86cd799439011",
          name: "Mohammed Ahmed",
          email: "mohammed@example.com",
          role: "user"
        }
      }
    }
  },
  // Password Management
  {
    id: 'pass-forgot',
    method: 'POST',
    path: '/api/auth/send-forgot-password',
    title: 'Forgot Password',
    desc: 'Request a password reset link to be sent to email.',
    params: [
      { name: 'email', type: 'string', required: true, desc: 'User email address' }
    ],
    response: {
      status: "success",
      message: "Password reset link sent to email"
    }
  },
  {
    id: 'pass-reset',
    method: 'POST',
    path: '/api/auth/reset-password',
    title: 'Reset Password',
    desc: 'Set a new password using the reset token from email.',
    params: [
      { name: 'email', type: 'string', required: true, desc: 'User email address' },
      { name: 'resetToken', type: 'string', required: true, desc: 'Token from email link' },
      { name: 'newPassword', type: 'string', required: true, desc: 'New strong password' }
    ],
    response: {
      status: "success",
      message: "Password reset successfully"
    }
  },
  // Profile Management
  {
    id: 'profile-get',
    method: 'GET',
    path: '/api/auth/user/account-information/:id',
    title: 'Get Profile',
    desc: 'Get account information for a specific user (Owner/Admin only).',
    params: [
      { name: 'id', type: 'string', required: true, desc: 'User ID' }
    ],
    response: {
      status: "success",
      data: {
        user: {
          name: "Mohammed Ahmed",
          email: "mohammed@example.com",
          lastLogin: "2025-11-14T10:30:00.000Z"
        }
      }
    }
  },
  {
    id: 'profile-update',
    method: 'PUT',
    path: '/api/auth/user/update/owner-account/:id',
    title: 'Update Profile',
    desc: 'Update basic profile information.',
    params: [
      { name: 'id', type: 'string', required: true, desc: 'User ID' },
      { name: 'name', type: 'string', required: false, desc: 'New name' },
      { name: 'email', type: 'string', required: false, desc: 'New email' }
    ],
    response: {
      status: "success",
      message: "Profile updated successfully"
    }
  },
  // Admin Operations
  {
    id: 'admin-users',
    method: 'GET',
    path: '/api/auth/allUsers',
    title: 'Get All Users',
    desc: 'Retrieve a list of all registered users (Admin only).',
    params: [],
    response: {
      status: "success",
      data: [
        { name: "User 1", email: "user1@example.com" },
        { name: "User 2", email: "user2@example.com" }
      ]
    }
  },
  {
    id: 'admin-delete',
    method: 'DELETE',
    path: '/api/auth/deleteUser/:id',
    title: 'Delete User',
    desc: 'Delete a specific user account (Admin only).',
    params: [
      { name: 'id', type: 'string', required: true, desc: 'User ID to delete' }
    ],
    response: {
      status: "success",
      message: "User deleted successfully"
    }
  }
];

const ApiPage = () => {
  const [activeId, setActiveId] = useState(endpoints[0].id);

  useEffect(() => {
    // ScrollSpy Logic
    const handleScroll = () => {
      const sections = endpoints.map(e => document.getElementById(e.id));
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        if (section && section.offsetTop <= scrollPos && (section.offsetTop + section.offsetHeight) > scrollPos) {
          setActiveId(section.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 100,
        behavior: 'smooth'
      });
      setActiveId(id);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F14] text-text-primary selection:bg-accent-1/30 selection:text-white relative">
      <SEO title="API Reference - NovaAuth" />
      
      <Suspense fallback={null}>
        <ParticleBackground />
      </Suspense>

      <div className="relative z-10">
        <Navbar />

        {/* Hero Section */}
        <div className="pt-32 pb-16 border-b border-white/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-accent-1/5 blur-[100px] pointer-events-none"></div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-accent-1/10 border border-accent-1/20">
                <Server className="w-5 h-5 text-accent-1" />
              </div>
              <span className="text-accent-1 font-mono text-sm">v1.0.0</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">API Reference</h1>
            <p className="text-xl text-text-muted max-w-2xl">
              Comprehensive documentation for the NovaAuth API. Build secure authentication flows with our RESTful endpoints.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar Navigation */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-32 space-y-8 max-h-[calc(100vh-8rem)] overflow-y-auto custom-scrollbar pr-4">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Authentication</h3>
                <ul className="space-y-1">
                  {endpoints.filter(e => e.id.startsWith('auth')).map(endpoint => (
                    <li key={endpoint.id}>
                      <button
                        onClick={() => scrollToSection(endpoint.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                          activeId === endpoint.id 
                            ? 'bg-accent-1/10 text-accent-1 border border-accent-1/20' 
                            : 'text-text-muted hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {endpoint.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Password</h3>
                <ul className="space-y-1">
                  {endpoints.filter(e => e.id.startsWith('pass')).map(endpoint => (
                    <li key={endpoint.id}>
                      <button
                        onClick={() => scrollToSection(endpoint.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                          activeId === endpoint.id 
                            ? 'bg-accent-1/10 text-accent-1 border border-accent-1/20' 
                            : 'text-text-muted hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {endpoint.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Profile</h3>
                <ul className="space-y-1">
                  {endpoints.filter(e => e.id.startsWith('profile')).map(endpoint => (
                    <li key={endpoint.id}>
                      <button
                        onClick={() => scrollToSection(endpoint.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                          activeId === endpoint.id 
                            ? 'bg-accent-1/10 text-accent-1 border border-accent-1/20' 
                            : 'text-text-muted hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {endpoint.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Admin</h3>
                <ul className="space-y-1">
                  {endpoints.filter(e => e.id.startsWith('admin')).map(endpoint => (
                    <li key={endpoint.id}>
                      <button
                        onClick={() => scrollToSection(endpoint.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                          activeId === endpoint.id 
                            ? 'bg-accent-1/10 text-accent-1 border border-accent-1/20' 
                            : 'text-text-muted hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {endpoint.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0 space-y-24">
            {endpoints.map((endpoint) => (
              <ApiEndpoint key={endpoint.id} endpoint={endpoint} />
            ))}
          </main>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default ApiPage;
