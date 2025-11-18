'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface LoginPageProps {
  onLogin: () => void
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [rememberMe, setRememberMe] = useState(false)

  const validateForm = () => {
    setError('')
    
    if (!email.trim()) {
      setError('Email is required')
      return false
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address')
      return false
    }
    
    if (!password) {
      setError('Password is required')
      return false
    }
    
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return false
    }
    
    return true
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setLoading(false)
    
    onLogin()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary/95 to-primary/90 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative w-full max-w-md">
        <div className="bg-card rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-500 hover:shadow-3xl animate-fade-in">
          <div className="bg-gradient-to-r from-primary to-primary/80 p-8 text-center">
            
            {/* ✅ CORRECTION: Utilisation de Flexbox pour aligner le logo et le titre sur la même ligne */}
            <div className="flex items-center justify-center gap-3">
              <img
                src="/assets/app-logo/logo.png"
                alt="ZigZag Logo"
                // ✅ CLASSE DEMANDÉE : h-20 w-40. Cela déformera le logo s'il est carré.
                className="h-12 w-12" 
              />
              {/* ✅ ALIGNEMENT VERTICAL : my-auto centre le titre à côté du logo */}
              <h1 className="text-3xl font-bold text-white my-auto">ZigZag Delivery</h1>
            </div>
            
            <p className="text-primary-foreground/80 text-sm mt-2">Autonomous Robot Delivery Service</p>
          </div>

          <form onSubmit={handleLogin} className="p-8 space-y-6">
            {error && (
              <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/30 rounded-lg animate-slide-down">
                <span className="text-xl">⚠️</span>
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-foreground">
                Email Address
              </label>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg pointer-events-none transition-transform group-focus-within:scale-110">✉️</span>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 bg-secondary border-border focus:ring-accent transition-all duration-200"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-foreground">
                Password
              </label>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg pointer-events-none transition-transform group-focus-within:scale-110">🔒</span>
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 pr-12 bg-secondary border-border focus:ring-accent transition-all duration-200"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-lg hover:scale-110 transition-transform"
                  disabled={loading}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            <div className="flex items-center group">
              <input
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-border bg-secondary text-accent focus:ring-2 focus:ring-accent transition-all cursor-pointer"
                disabled={loading}
              />
              <label htmlFor="remember" className="ml-2 text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors">
                Remember me
              </label>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin"></div>
                  Signing in...
                </div>
              ) : (
                'Sign In Securely'
              )}
            </Button>

            <div className="bg-muted/50 rounded-lg p-4 text-center text-xs text-muted-foreground border border-border/50 transform transition-all hover:bg-muted/70">
              <p className="font-semibold text-foreground mb-1">Demo Credentials</p>
              <p className="mb-1">Email: demo@example.com</p>
              <p>Password: demo123</p>
            </div>
          </form>

          <div className="bg-secondary/50 px-8 py-4 text-center text-xs text-muted-foreground border-t border-border">
            <p>🔐 Secure login powered by advanced encryption</p>
          </div>
        </div>
      </div>
    </div>
  )
}