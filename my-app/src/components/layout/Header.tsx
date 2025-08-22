"use client"
import React from 'react'
import Link from 'next/link'
import { Search, User, LogIn, Menu, X, ChevronDown , Crown } from 'lucide-react'
import { useState } from 'react'
import LoginModal from '../auth/LoginModal'
import RegisterModal from '../auth/RegisterModal'
import ForgotPasswordModal from '../auth/ForgotPasswordModal'
import ResetPasswordModal from '../auth/ResetPasswordModal'
import { useAuth } from '@/lib/hooks/useAuth'
import NavDropdown from './NavDropdown';
import { navigationMenu } from '@/lib/data/navigationMenu'

export default function Header() {
  const { user, isLoggedIn, isLoading, logout } = useAuth()

  const [showDropdown, setShowDropdown] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false)
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileActiveSubmenu, setMobileActiveSubmenu] = useState<string | null>(null)


  const handleLogin = () => {
    setShowLoginModal(true)
  }

  const handleLogout = () => {
    logout()
    setShowDropdown(false)
  }

  const switchToRegister = () => {
    setShowLoginModal(false)
    setShowRegisterModal(true)
  }

  const switchToLogin = () => {
    setShowRegisterModal(false)
    setShowForgotPasswordModal(false)
    setShowLoginModal(true)
  }

  const switchToForgotPassword = () => {
    setShowLoginModal(false)
    setShowForgotPasswordModal(true)
  }

  const backToLoginFromForgot = () => {
    setShowForgotPasswordModal(false)
    setShowLoginModal(true)
  }

  const openResetPassword = () => {
    setShowForgotPasswordModal(false)
    setShowResetPasswordModal(true)
  }

  const backToLoginFromReset = () => {
    setShowResetPasswordModal(false)
    setShowLoginModal(true)
  }


  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
    setMobileActiveSubmenu(null)
  }

  const toggleMobileSubmenu = (key: string) => {
    setMobileActiveSubmenu(mobileActiveSubmenu === key ? null : key)
  }

  return (
    <>
      <header className="bg-white sticky top-0 z-50">
        <div className="max-w-8xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center z-50">
              <div className="text-xl md:text-2xl font-bold">
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Greetings</span>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {Object.entries(navigationMenu).map(([key, menu]) => (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(key)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button className="d-flex align-items-center px-3 py-3  text-neutral-800 cursor-default">
                    <span className='font-semibold text-sm'>{menu.title}</span>
                  </button>

             
                  {activeDropdown === key && (
                    <NavDropdown
                      columns={menu.columns}
                      uploadSection={menu.uploadSection}
                    />
                  )}
                </div>
              ))}

            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg z-50"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-600" />
              ) : (
                <Menu className="w-6 h-6 text-gray-600" />
              )}
            </button>

            {/* Desktop Right Section */}
            <div className="hidden md:flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <Search className="w-5 h-5 text-gray-600" />
              </button>

              {isLoading ? (
                <div className="w-10 h-10 bg-gray-200 animate-pulse rounded-full"></div>
              ) : isLoggedIn ? (
                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold"
                  >
                    {user?.name.charAt(0).toUpperCase()}
                  </button>

                  {showDropdown && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                      <Link href="/profile" className="block px-4 py-2 hover:bg-gray-100">
                        Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={handleLogin}
                  className="flex items-center gap-2 bg-gray-100 text-black font-semibold rounded-full px-2 py-2 text-sm"
                >
                  <span>Log in</span>
                </button>
              )}

              <div className="flex bg-purple-600 text-white px-2.5 py-2.5 rounded-full text-sm font-medium hover:bg-purple-700">
               <Crown className="w-5 h-5 text-white mr-2" />
               <span className='font-semibold text-sm'>Go Premium</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`
            md:hidden fixed inset-x-0 top-16 bg-white shadow-lg transition-all duration-300 ease-in-out z-40 overflow-hidden
            ${mobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}
          `}
        >
          <div className="max-h-[calc(100vh-4rem)] overflow-y-auto">
            {/* Mobile Navigation */}
            <nav className="px-4 py-4">
              {Object.entries(navigationMenu).map(([key, menu]) => (
                <div key={key} className="border-b border-gray-100 last:border-b-0">
                  <button
                    onClick={() => toggleMobileSubmenu(key)}
                    className="w-full flex items-center justify-between py-3 text-gray-700 hover:text-gray-900"
                  >
                    <span className="font-medium">{menu.title}</span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-200 ${mobileActiveSubmenu === key ? 'rotate-180' : ''
                        }`}
                    />
                  </button>

                  {/* Mobile Submenu */}
                  <div
                    className={`
                      overflow-hidden transition-all duration-300 ease-in-out
                      ${mobileActiveSubmenu === key ? 'max-h-96 pb-3' : 'max-h-0'}
                    `}
                  >
                    {menu.columns.map((column, index) => (
                      <div key={index} className="pl-4">
                        {column.headingPath ? (
                          <Link
                            href={column.headingPath}
                            className="block py-2 text-sm font-semibold text-gray-900 hover:text-purple-600"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {column.heading}
                          </Link>
                        ) : (
                          <h3 className="py-2 text-sm font-semibold text-gray-900">
                            {column.heading}
                          </h3>
                        )}
                        <ul className="pl-4">
                          {column.links.map((link) => (
                            <li key={link.path}>
                              <Link
                                href={link.path}
                                className="block py-1.5 text-sm text-gray-600 hover:text-purple-600"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {link.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </nav>

            {/* Mobile User Section */}
            <div className="border-t border-gray-200 px-4 py-4">
              <div className="flex items-center justify-between mb-4">
                <button className="p-2 hover:bg-gray-100 rounded-full">
                  <Search className="w-5 h-5 text-gray-600" />
                </button>

                {isLoading ? (
                  <div className="w-10 h-10 bg-gray-200 animate-pulse rounded-full"></div>
                ) : isLoggedIn ? (
                  <div className="flex items-center gap-4">
                    <Link
                      href="/profile"
                      className="flex items-center gap-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {user?.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-sm font-medium">Profile</span>
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout()
                        setMobileMenuOpen(false)
                      }}
                      className="text-sm text-red-600 font-medium"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      handleLogin()
                      setMobileMenuOpen(false)
                    }}
                    className="flex items-center gap-2 bg-gray-100 text-black font-semibold rounded-full px-4 py-2 text-sm"
                  >
                    <span>Log in</span>
                  </button>
                )}
              </div>

              <button className="w-full bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-purple-700">
                Go Premium
              </button>
            </div>
          </div>
        </div>
      </header>
      {/* Login Modal */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSwitchToRegister={switchToRegister}
        onLoginSuccess={() => setShowLoginModal(false)}
        onSwitchToForgotPassword={switchToForgotPassword}

      />

      {/* Register Modal */}
      <RegisterModal
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        onSwitchToLogin={switchToLogin}
        onRegisterSuccess={() => setShowRegisterModal(false)}
      />

      {/* Forgot Password Modal */}
      <ForgotPasswordModal
        isOpen={showForgotPasswordModal}
        onClose={() => setShowForgotPasswordModal(false)}
        onBackToLogin={backToLoginFromForgot}
        onResetPassword={openResetPassword}
      />

      {/* Reset Password Modal */}
      <ResetPasswordModal
        isOpen={showResetPasswordModal}
        onClose={() => setShowResetPasswordModal(false)}
        onBackToLogin={backToLoginFromReset}
        token="demo-token-12345"
      />
    </>
  )
}
