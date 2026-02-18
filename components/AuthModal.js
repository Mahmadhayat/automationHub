'use client'

import { useState, useId } from 'react'
import { useAuth } from '../context/AuthContext'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { X, User, Store, Shield } from 'lucide-react'

const AuthModal = ({ isOpen, onClose, type, userType }) => {
  const { login, signup } = useAuth()
  const id = useId()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (!isOpen) return null

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (type === 'signup') {
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match')
          toast.error('Passwords do not match. Please try again.')
          setLoading(false)
          return
        }
        
        const userData = {
          email: formData.email,
          name: formData.name,
          role: userType
        }
        
        await signup(userData)
        toast.success(`Welcome to MarketPlace, ${userData.name}!`)
      } else {
        // For demo purposes, create some default accounts
        const demoAccounts = {
          'admin@marketplace.com': { email: 'admin@marketplace.com', name: 'Admin User', role: 'admin' },
          'seller@marketplace.com': { email: 'seller@marketplace.com', name: 'John Seller', role: 'seller' },
          'buyer@marketplace.com': { email: 'buyer@marketplace.com', name: 'Jane Buyer', role: 'buyer' }
        }
        
        if (demoAccounts[formData.email]) {
          await login(demoAccounts[formData.email])
          toast.success(`Welcome back, ${demoAccounts[formData.email].name}!`)
        } else {
          // For any other email, create a new user with the specified role
          const userData = {
            email: formData.email,
            name: formData.name || formData.email.split('@')[0],
            role: userType
          }
          await login(userData)
          toast.success(`Logged in as ${userData.name}`)
        }
      }
      
      onClose()
    } catch (err) {
      setError('Authentication failed. Please try again.')
      toast.error('Authentication failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  const roleConfig = {
    buyer: {
      icon: User,
      title: 'Customer',
      description: 'Shop from thousands of sellers',
      color: 'bg-blue-500'
    },
    seller: {
      icon: Store,
      title: 'Seller',
      description: 'Sell your products online',
      color: 'bg-green-500'
    },
    admin: {
      icon: Shield,
      title: 'Admin',
      description: 'Manage the platform',
      color: 'bg-red-500'
    }
  }

  const RoleIcon = roleConfig[userType].icon

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-white">
        <CardHeader className="relative text-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute right-2 top-2"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </Button>
          
          <div className="flex items-center justify-center mb-4">
            <div className={`p-3 rounded-full ${roleConfig[userType].color} text-white`}>
              <RoleIcon className="h-6 w-6" />
            </div>
          </div>
          
          <CardTitle className="text-2xl text-primary">
            {type === 'login' ? 'Login' : 'Sign Up'} as {roleConfig[userType].title}
          </CardTitle>
          
          <Badge variant="secondary" className="mt-2">
            {roleConfig[userType].description}
          </Badge>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {type === 'signup' && (
              <div>
                <label htmlFor={`${id}-name`} className="block text-sm font-medium text-charcoal mb-1">
                  Full Name
                </label>
                <Input
                  id={`${id}-name`}
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="border-primary/20 focus:border-primary"
                />
              </div>
            )}
            
            <div>
              <label htmlFor={`${id}-email`} className="block text-sm font-medium text-charcoal mb-1">
                Email Address
              </label>
              <Input
                id={`${id}-email`}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="border-primary/20 focus:border-primary"
              />
            </div>
            
            <div>
              <label htmlFor={`${id}-password`} className="block text-sm font-medium text-charcoal mb-1">
                Password
              </label>
              <Input
                id={`${id}-password`}
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="border-primary/20 focus:border-primary"
              />
            </div>
            
            {type === 'signup' && (
              <div>
                <label htmlFor={`${id}-confirmPassword`} className="block text-sm font-medium text-charcoal mb-1">
                  Confirm Password
                </label>
                <Input
                  id={`${id}-confirmPassword`}
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                  className="border-primary/20 focus:border-primary"
                />
              </div>
            )}
            
            {error && (
              <div className="text-red-500 text-sm bg-red-50 p-2 rounded">
                {error}
              </div>
            )}
            
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90"
              disabled={loading}
            >
              {loading ? 'Please wait...' : (type === 'login' ? 'Login' : 'Create Account')}
            </Button>
          </form>
          
          {type === 'login' && (
            <div className="mt-4 p-3 bg-cream rounded-lg text-sm text-charcoal">
              <p className="font-medium mb-2">Demo Accounts:</p>
              <p>Admin: admin@marketplace.com</p>
              <p>Seller: seller@marketplace.com</p>
              <p>Buyer: buyer@marketplace.com</p>
              <p className="text-xs mt-2 opacity-70">Password: any password</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default AuthModal