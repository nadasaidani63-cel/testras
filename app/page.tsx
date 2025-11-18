'use client'

import { useState, useEffect } from 'react'
import LoginPage from '@/components/pages/login-page'
import MainInterface from '@/components/pages/main-interface'
import OrderConfirmation from '@/components/pages/order-confirmation'
import PaymentPage from '@/components/pages/payment-page'
import SplashScreen from '@/components/pages/splash-screen'

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)
  const [currentPage, setCurrentPage] = useState('login')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [cartItems, setCartItems] = useState([])

  const handleSplashComplete = () => {
    setShowSplash(false)
  }

  const handleLogin = () => {
    setIsAuthenticated(true)
    setCurrentPage('main')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentPage('login')
  }

  const handleProceedToCheckout = () => {
    setCurrentPage('confirmation')
  }

  const handleBackToShopping = () => {
    setCurrentPage('main')
  }

  const handleProceedToPayment = () => {
    setCurrentPage('payment')
  }

  const handleCompleteOrder = () => {
    setCartItems([])
    setCurrentPage('main')
  }

  return (
    <main className="min-h-screen bg-background">
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      
      {!isAuthenticated ? (
        <LoginPage onLogin={handleLogin} />
      ) : currentPage === 'main' ? (
        <MainInterface 
          cartItems={cartItems}
          setCartItems={setCartItems}
          onCheckout={handleProceedToCheckout}
          onLogout={handleLogout}
        />
      ) : currentPage === 'confirmation' ? (
        <OrderConfirmation 
          cartItems={cartItems}
          onBack={handleBackToShopping}
          onProceedToPayment={handleProceedToPayment}
        />
      ) : currentPage === 'payment' ? (
        <PaymentPage 
          cartItems={cartItems}
          onBack={() => setCurrentPage('confirmation')}
          onComplete={handleCompleteOrder}
        />
      ) : null}
    </main>
  )
}
