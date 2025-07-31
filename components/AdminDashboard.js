'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  Store, 
  Package, 
  DollarSign, 
  TrendingUp, 
  Shield,
  LogOut,
  Eye,
  BarChart3,
  AlertTriangle
} from 'lucide-react'

const AdminDashboard = () => {
  const { user, logout } = useAuth()
  const [allUsers, setAllUsers] = useState([])
  const [allProducts, setAllProducts] = useState([])
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSellers: 0,
    totalBuyers: 0,
    totalProducts: 0,
    totalRevenue: 0
  })

  useEffect(() => {
    // Load all users
    const users = JSON.parse(localStorage.getItem('allUsers') || '[]')
    setAllUsers(users)

    // Load all products from all sellers
    const allStoredProducts = []
    users.filter(u => u.role === 'seller').forEach(seller => {
      const sellerProducts = JSON.parse(localStorage.getItem(`seller_products_${seller.id}`) || '[]')
      allStoredProducts.push(...sellerProducts)
    })
    setAllProducts(allStoredProducts)

    // Calculate stats
    const sellers = users.filter(u => u.role === 'seller')
    const buyers = users.filter(u => u.role === 'buyer')
    const totalRevenue = allStoredProducts.reduce((sum, p) => sum + (p.price * (p.reviews || 1)), 0)

    setStats({
      totalUsers: users.length,
      totalSellers: sellers.length,
      totalBuyers: buyers.length,
      totalProducts: allStoredProducts.length,
      totalRevenue
    })
  }, [])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'bg-red-500'
      case 'seller': return 'bg-green-500'
      case 'buyer': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="min-h-screen admin-dashboard-bg">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-primary">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-8 w-8 text-primary" />
                <div>
                  <h1 className="text-2xl font-bold text-primary">Admin Dashboard</h1>
                  <p className="text-sm text-charcoal">System Overview & Management</p>
                </div>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              onClick={logout}
              className="border-primary text-primary hover:bg-primary hover:text-white"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card className="bg-white border-primary/20">
            <CardContent className="flex items-center p-6">
              <Users className="h-8 w-8 text-blue-500 mr-4" />
              <div>
                <p className="text-sm font-medium text-charcoal/70">Total Users</p>
                <p className="text-2xl font-bold text-blue-500">{stats.totalUsers}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-primary/20">
            <CardContent className="flex items-center p-6">
              <Store className="h-8 w-8 text-green-500 mr-4" />
              <div>
                <p className="text-sm font-medium text-charcoal/70">Sellers</p>
                <p className="text-2xl font-bold text-green-500">{stats.totalSellers}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-primary/20">
            <CardContent className="flex items-center p-6">
              <Users className="h-8 w-8 text-purple-500 mr-4" />
              <div>
                <p className="text-sm font-medium text-charcoal/70">Buyers</p>
                <p className="text-2xl font-bold text-purple-500">{stats.totalBuyers}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-primary/20">
            <CardContent className="flex items-center p-6">
              <Package className="h-8 w-8 text-primary mr-4" />
              <div>
                <p className="text-sm font-medium text-charcoal/70">Products</p>
                <p className="text-2xl font-bold text-primary">{stats.totalProducts}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-primary/20">
            <CardContent className="flex items-center p-6">
              <DollarSign className="h-8 w-8 text-yellow-500 mr-4" />
              <div>
                <p className="text-sm font-medium text-charcoal/70">Revenue</p>
                <p className="text-2xl font-bold text-yellow-500">${stats.totalRevenue.toFixed(0)}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Users Management */}
          <Card className="bg-white border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary flex items-center">
                <Users className="h-5 w-5 mr-2" />
                User Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {allUsers.map(user => (
                  <div key={user.id} className="flex items-center justify-between p-3 border border-primary/20 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${getRoleColor(user.role)}`}></div>
                      <div>
                        <p className="font-medium text-charcoal">{user.name}</p>
                        <p className="text-sm text-charcoal/70">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className="capitalize">
                        {user.role}
                      </Badge>
                      <p className="text-xs text-charcoal/50">
                        {formatDate(user.createdAt)}
                      </p>
                    </div>
                  </div>
                ))}
                {allUsers.length === 0 && (
                  <p className="text-center text-charcoal/70 py-8">No users registered yet</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Products Overview */}
          <Card className="bg-white border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary flex items-center">
                <Package className="h-5 w-5 mr-2" />
                Products Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {allProducts.map(product => (
                  <div key={product.id} className="flex items-center justify-between p-3 border border-primary/20 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <div>
                        <p className="font-medium text-charcoal line-clamp-1">{product.name}</p>
                        <p className="text-sm text-charcoal/70">by {product.seller}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">${product.price}</p>
                      <Badge variant="secondary" className="text-xs">
                        {product.category}
                      </Badge>
                    </div>
                  </div>
                ))}
                {allProducts.length === 0 && (
                  <p className="text-center text-charcoal/70 py-8">No products listed yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Health */}
        <Card className="mt-8 bg-white border-primary/20">
          <CardHeader>
            <CardTitle className="text-primary flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              System Health & Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-500 mb-2">98.5%</div>
                <p className="text-sm text-charcoal/70">System Uptime</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-500 mb-2">24.7s</div>
                <p className="text-sm text-charcoal/70">Avg Response Time</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-500 mb-2">2.4k</div>
                <p className="text-sm text-charcoal/70">Daily Active Users</p>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <p className="text-green-700 font-medium">All systems operational</p>
              </div>
              <p className="text-sm text-green-600 mt-1">No critical issues detected</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AdminDashboard