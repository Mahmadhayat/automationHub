'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Plus, 
  Store, 
  Package, 
  DollarSign, 
  TrendingUp, 
  Edit, 
  Trash2, 
  LogOut,
  Eye,
  BarChart3,
  Upload
} from 'lucide-react'

const SellerDashboard = () => {
  const { user, logout } = useAuth()
  const [products, setProducts] = useState([])
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    image: '',
    category: 'Electronics',
    description: ''
  })

  // Load seller's products from localStorage
  useEffect(() => {
    const savedProducts = localStorage.getItem(`seller_products_${user.id}`)
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts))
    } else {
      // Add some demo products for new sellers
      const demoProducts = [
        {
          id: Date.now().toString(),
          name: 'Sample Product 1',
          price: 99,
          image: 'https://images.unsplash.com/photo-1688561808434-886a6dd97b8c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2V8ZW58MHx8fHwxNzUzOTUxNTAyfDA&ixlib=rb-4.1.0&q=85',
          category: 'Electronics',
          description: 'A great sample product to get you started',
          seller: user.name,
          sellerId: user.id,
          rating: 4.5,
          reviews: 12,
          createdAt: new Date().toISOString()
        }
      ]
      setProducts(demoProducts)
      localStorage.setItem(`seller_products_${user.id}`, JSON.stringify(demoProducts))
    }
  }, [user.id, user.name])

  const handleAddProduct = (e) => {
    e.preventDefault()
    const product = {
      id: Date.now().toString(),
      ...newProduct,
      price: parseFloat(newProduct.price),
      seller: user.name,
      sellerId: user.id,
      rating: 0,
      reviews: 0,
      createdAt: new Date().toISOString()
    }

    const updatedProducts = [...products, product]
    setProducts(updatedProducts)
    localStorage.setItem(`seller_products_${user.id}`, JSON.stringify(updatedProducts))
    
    setNewProduct({
      name: '',
      price: '',
      image: '',
      category: 'Electronics',
      description: ''
    })
    setShowAddProduct(false)
  }

  const handleDeleteProduct = (productId) => {
    if (confirm('Are you sure you want to delete this product?')) {
      const updatedProducts = products.filter(p => p.id !== productId)
      setProducts(updatedProducts)
      localStorage.setItem(`seller_products_${user.id}`, JSON.stringify(updatedProducts))
      toast.success('Product deleted successfully')
    }
  }

  const categories = ['Electronics', 'Fashion', 'Home', 'Gifts', 'Sports', 'Books']

  const stats = {
    totalProducts: products.length,
    totalRevenue: products.reduce((sum, p) => sum + (p.price * (p.reviews || 1)), 0),
    totalOrders: products.reduce((sum, p) => sum + (p.reviews || 0), 0),
    avgRating: products.length > 0 
      ? (products.reduce((sum, p) => sum + (p.rating || 0), 0) / products.length).toFixed(1)
      : 0
  }

  return (
    <div className="min-h-screen seller-dashboard-bg">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-primary">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Store className="h-8 w-8 text-primary" />
                <div>
                  <h1 className="text-2xl font-bold text-primary">Seller Dashboard</h1>
                  <p className="text-sm text-charcoal">Welcome, {user.name}</p>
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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white border-primary/20">
            <CardContent className="flex items-center p-6">
              <Package className="h-8 w-8 text-primary mr-4" />
              <div>
                <p className="text-sm font-medium text-charcoal/70">Total Products</p>
                <p className="text-2xl font-bold text-primary">{stats.totalProducts}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-primary/20">
            <CardContent className="flex items-center p-6">
              <DollarSign className="h-8 w-8 text-green-500 mr-4" />
              <div>
                <p className="text-sm font-medium text-charcoal/70">Total Revenue</p>
                <p className="text-2xl font-bold text-green-500">${stats.totalRevenue.toFixed(0)}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-primary/20">
            <CardContent className="flex items-center p-6">
              <TrendingUp className="h-8 w-8 text-blue-500 mr-4" />
              <div>
                <p className="text-sm font-medium text-charcoal/70">Total Orders</p>
                <p className="text-2xl font-bold text-blue-500">{stats.totalOrders}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white border-primary/20">
            <CardContent className="flex items-center p-6">
              <BarChart3 className="h-8 w-8 text-yellow-500 mr-4" />
              <div>
                <p className="text-sm font-medium text-charcoal/70">Avg Rating</p>
                <p className="text-2xl font-bold text-yellow-500">{stats.avgRating}⭐</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Products Management */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">My Products</h2>
          <Button 
            onClick={() => setShowAddProduct(true)}
            className="bg-primary hover:bg-primary/90"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </div>

        {/* Add Product Form */}
        {showAddProduct && (
          <Card className="mb-6 bg-white border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary">Add New Product</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddProduct} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      Product Name
                    </label>
                    <Input
                      type="text"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                      required
                      className="border-primary/20 focus:border-primary"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      Price ($)
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                      required
                      className="border-primary/20 focus:border-primary"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      Category
                    </label>
                    <select
                      value={newProduct.category}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full h-10 rounded-md border border-input bg-background px-3 py-2"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      Image URL
                    </label>
                    <Input
                      type="url"
                      value={newProduct.image}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, image: e.target.value }))}
                      required
                      className="border-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1">
                    Description
                  </label>
                  <textarea
                    value={newProduct.description}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                  />
                </div>
                
                <div className="flex space-x-2">
                  <Button type="submit" className="bg-primary hover:bg-primary/90">
                    Add Product
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={() => setShowAddProduct(false)}
                    className="border-primary text-primary hover:bg-primary hover:text-white"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <Card key={product.id} className="bg-white border-primary/20">
              <CardHeader className="p-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
              </CardHeader>
              
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-lg font-semibold text-charcoal line-clamp-1">
                    {product.name}
                  </CardTitle>
                  <Badge variant="secondary">{product.category}</Badge>
                </div>
                
                <p className="text-sm text-charcoal/70 mb-2 line-clamp-2">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-primary">
                    ${product.price}
                  </span>
                  <div className="text-sm text-charcoal/70">
                    {product.rating}⭐ ({product.reviews} reviews)
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-primary text-primary hover:bg-primary hover:text-white"
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteProduct(product.id)}
                    className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                    aria-label={`Delete ${product.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {products.length === 0 && (
          <div className="text-center py-12 text-white">
            <Package className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-semibold mb-2">No products yet</h3>
            <p className="opacity-70 mb-4">Start by adding your first product to the marketplace</p>
            <Button 
              onClick={() => setShowAddProduct(true)}
              className="bg-primary hover:bg-primary/90"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Product
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default SellerDashboard