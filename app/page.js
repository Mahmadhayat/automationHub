'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, ShoppingCart, User, Star, Filter, Heart } from 'lucide-react'
import AuthModal from '../components/AuthModal'
import Cart from '../components/Cart'
import SellerDashboard from '../components/SellerDashboard'
import AdminDashboard from '../components/AdminDashboard'

// Mock products data with more variety
const mockProducts = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 299,
    originalPrice: 399,
    image: 'https://images.unsplash.com/photo-1688561808434-886a6dd97b8c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2V8ZW58MHx8fHwxNzUzOTUxNTAyfDA&ixlib=rb-4.1.0&q=85',
    category: 'Electronics',
    seller: 'TechStore Pro',
    rating: 4.8,
    reviews: 2340,
    description: 'High-quality wireless headphones with noise cancellation',
    isFeatured: true,
    isTopSeller: true,
    discount: 25,
    inStock: true,
    fastDelivery: true
  },
  {
    id: '2',
    name: 'Organic Cotton T-Shirt',
    price: 29,
    originalPrice: 39,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxzaG9wcGluZ3xlbnwwfHx8fDE3NTM4OTA1Njl8MA&ixlib=rb-4.1.0&q=85',
    category: 'Fashion',
    seller: 'EcoFashion',
    rating: 4.5,
    reviews: 890,
    description: 'Comfortable and sustainable organic cotton t-shirt',
    isFeatured: false,
    isTopSeller: true,
    discount: 23,
    inStock: true,
    fastDelivery: true
  },
  {
    id: '3',
    name: 'Smart Fitness Watch',
    price: 199,
    originalPrice: 249,
    image: 'https://images.unsplash.com/photo-1539278383962-a7774385fa02?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwzfHxlY29tbWVyY2V8ZW58MHx8fHwxNzUzOTUxNTAyfDA&ixlib=rb-4.1.0&q=85',
    category: 'Electronics',
    seller: 'FitTech Solutions',
    rating: 4.7,
    reviews: 1560,
    description: 'Advanced fitness tracking with heart rate monitoring',
    isFeatured: true,
    isTopSeller: false,
    discount: 20,
    inStock: true,
    fastDelivery: false
  },
  {
    id: '4',
    name: 'Handcrafted Leather Bag',
    price: 149,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxlY29tbWVyY2V8ZW58MHx8fHwxNzUzOTUxNTAyfDA&ixlib=rb-4.1.0&q=85',
    category: 'Fashion',
    seller: 'Artisan Crafts',
    rating: 4.9,
    reviews: 670,
    description: 'Beautifully crafted genuine leather handbag',
    isFeatured: false,
    isTopSeller: true,
    discount: 25,
    inStock: true,
    fastDelivery: true
  },
  {
    id: '5',
    name: 'Home Coffee Maker',
    price: 89,
    originalPrice: 129,
    image: 'https://images.unsplash.com/photo-1481437156560-3205f6a55735?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxzaG9wcGluZ3xlbnwwfHx8fDE3NTM4OTA1Njl8MA&ixlib=rb-4.1.0&q=85',
    category: 'Home & Kitchen',
    seller: 'Kitchen Essentials',
    rating: 4.3,
    reviews: 1230,
    description: 'Brew perfect coffee at home with this premium coffee maker',
    isFeatured: true,
    isTopSeller: false,
    discount: 31,
    inStock: true,
    fastDelivery: true
  },
  {
    id: '6',
    name: 'Gift Box Collection',
    price: 59,
    originalPrice: 79,
    image: 'https://images.pexels.com/photos/1050244/pexels-photo-1050244.jpeg',
    category: 'Gifts',
    seller: 'Gift Paradise',
    rating: 4.6,
    reviews: 910,
    description: 'Beautiful gift box collection for special occasions',
    isFeatured: false,
    isTopSeller: false,
    discount: 25,
    inStock: true,
    fastDelivery: false
  },
  {
    id: '7',
    name: 'Gaming Mechanical Keyboard',
    price: 129,
    originalPrice: 179,
    image: 'https://images.unsplash.com/photo-1688561808434-886a6dd97b8c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2V8ZW58MHx8fHwxNzUzOTUxNTAyfDA&ixlib=rb-4.1.0&q=85',
    category: 'Electronics',
    seller: 'GameTech Pro',
    rating: 4.7,
    reviews: 2100,
    description: 'RGB mechanical keyboard for professional gaming',
    isFeatured: true,
    isTopSeller: true,
    discount: 28,
    inStock: false,
    fastDelivery: true
  },
  {
    id: '8',
    name: 'Wireless Phone Charger',
    price: 39,
    originalPrice: 59,
    image: 'https://images.unsplash.com/photo-1539278383962-a7774385fa02?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwzfHxlY29tbWVyY2V8ZW58MHx8fHwxNzUzOTUxNTAyfDA&ixlib=rb-4.1.0&q=85',
    category: 'Electronics',
    seller: 'TechStore Pro',
    rating: 4.4,
    reviews: 890,
    description: 'Fast wireless charging for all compatible devices',
    isFeatured: false,
    isTopSeller: true,
    discount: 34,
    inStock: true,
    fastDelivery: true
  }
]

// Mock categories with images
const categoryShowcase = [
  {
    name: 'Electronics',
    image: 'https://images.unsplash.com/photo-1688561808434-886a6dd97b8c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2V8ZW58MHx8fHwxNzUzOTUxNTAyfDA&ixlib=rb-4.1.0&q=85',
    count: '2.5k+ items',
    color: 'from-blue-500 to-blue-600'
  },
  {
    name: 'Fashion',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxzaG9wcGluZ3xlbnwwfHx8fDE3NTM4OTA1Njl8MA&ixlib=rb-4.1.0&q=85',
    count: '1.8k+ items',
    color: 'from-pink-500 to-rose-600'
  },
  {
    name: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1481437156560-3205f6a55735?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxzaG9wcGluZ3xlbnwwfHx8fDE3NTM4OTA1Njl8MA&ixlib=rb-4.1.0&q=85',
    count: '3.2k+ items',
    color: 'from-green-500 to-emerald-600'
  },
  {
    name: 'Sports & Fitness',
    image: 'https://images.unsplash.com/photo-1539278383962-a7774385fa02?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwzfHxlY29tbWVyY2V8ZW58MHx8fHwxNzUzOTUxNTAyfDA&ixlib=rb-4.1.0&q=85',
    count: '900+ items',
    color: 'from-orange-500 to-amber-600'
  },
  {
    name: 'Books & Media',
    image: 'https://images.pexels.com/photos/1050244/pexels-photo-1050244.jpeg',
    count: '1.5k+ items',
    color: 'from-purple-500 to-violet-600'
  },
  {
    name: 'Automotive',
    image: 'https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxlY29tbWVyY2V8ZW58MHx8fHwxNzUzOTUxNTAyfDA&ixlib=rb-4.1.0&q=85',
    count: '650+ items',
    color: 'from-gray-500 to-slate-600'
  }
]

// Top sellers data
const topSellers = [
  {
    id: 'seller1',
    name: 'TechStore Pro',
    image: 'https://images.unsplash.com/photo-1688561808434-886a6dd97b8c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2V8ZW58MHx8fHwxNzUzOTUxNTAyfDA&ixlib=rb-4.1.0&q=85',
    rating: 4.9,
    products: 450,
    verified: true,
    description: 'Premium Electronics & Gadgets'
  },
  {
    id: 'seller2',
    name: 'EcoFashion',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxzaG9wcGluZ3xlbnwwfHx8fDE3NTM4OTA1Njl8MA&ixlib=rb-4.1.0&q=85',
    rating: 4.8,
    products: 320,
    verified: true,
    description: 'Sustainable Fashion & Clothing'
  },
  {
    id: 'seller3',
    name: 'Kitchen Essentials',
    image: 'https://images.unsplash.com/photo-1481437156560-3205f6a55735?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxzaG9wcGluZ3xlbnwwfHx8fDE3NTM4OTA1Njl8MA&ixlib=rb-4.1.0&q=85',
    rating: 4.7,
    products: 280,
    verified: true,
    description: 'Home & Kitchen Appliances'
  },
  {
    id: 'seller4',
    name: 'Artisan Crafts',
    image: 'https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxlY29tbWVyY2V8ZW58MHx8fHwxNzUzOTUxNTAyfDA&ixlib=rb-4.1.0&q=85',
    rating: 4.9,
    products: 180,
    verified: true,
    description: 'Handmade & Artisan Products'
  }
]

const Marketplace = () => {
  const { user } = useAuth()
  const { addToCart, getCartItemsCount, setIsOpen } = useCart()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authType, setAuthType] = useState('login')
  const [userType, setUserType] = useState('buyer')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [filteredProducts, setFilteredProducts] = useState(mockProducts)

  const categories = ['All', 'Electronics', 'Fashion', 'Home & Kitchen', 'Sports & Fitness', 'Books & Media', 'Automotive', 'Health & Beauty', 'Toys & Games', 'Gifts']

  useEffect(() => {
    let filtered = mockProducts

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.seller.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    setFilteredProducts(filtered)
  }, [searchTerm, selectedCategory])

  const handleAuth = (type, role) => {
    setAuthType(type)
    setUserType(role)
    setShowAuthModal(true)
  }

  // Redirect based on user role
  if (user && user.role === 'seller') {
    return <SellerDashboard />
  }

  if (user && user.role === 'admin') {
    return <AdminDashboard />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="glass-effect shadow-xl border-b border-blue-200/50 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MarketPlace
              </h1>
              <Badge className="category-badge shadow-lg">Multi-Vendor</Badge>
            </div>

            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Search products or sellers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-blue-200 focus:border-blue-500 bg-white/80 backdrop-blur-sm shadow-lg"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsOpen(true)}
                className="relative border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white shadow-lg bg-white/80 backdrop-blur-sm"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart ({getCartItemsCount()})
              </Button>

              {user ? (
                <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg">
                  <User className="h-4 w-4 text-blue-600" />
                  <span className="text-slate-700 font-medium">Hello, {user.name}</span>
                </div>
              ) : (
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAuth('login', 'buyer')}
                    className="border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white shadow-lg bg-white/80 backdrop-blur-sm"
                  >
                    Login
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleAuth('signup', 'seller')}
                    className="btn-primary shadow-lg"
                  >
                    Become Seller
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-gradient py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent mb-6">
            Discover Amazing Products
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Shop from thousands of verified sellers offering unique products with secure cash on delivery
          </p>
          
          {!user && (
            <div className="flex justify-center space-x-4 mb-8">
              <Button
                size="lg"
                onClick={() => handleAuth('signup', 'buyer')}
                className="btn-primary text-white px-8 py-4 text-lg font-semibold shadow-xl"
              >
                Start Shopping
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => handleAuth('signup', 'seller')}
                className="border-2 border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white px-8 py-4 text-lg font-semibold shadow-xl bg-white/80 backdrop-blur-sm"
              >
                Become a Seller
              </Button>
            </div>
          )}

          {/* Quick Role Access */}
          <div className="flex justify-center space-x-6 text-sm">
            <button
              onClick={() => handleAuth('login', 'admin')}
              className="text-slate-500 hover:text-blue-600 underline transition-colors"
            >
              Admin Login
            </button>
            <span className="text-slate-300">|</span>
            <button
              onClick={() => handleAuth('login', 'seller')}
              className="text-slate-500 hover:text-blue-600 underline transition-colors"
            >
              Seller Login
            </button>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center space-x-4 overflow-x-auto bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
          <Filter className="h-5 w-5 text-blue-600 flex-shrink-0" />
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category 
                ? "btn-primary whitespace-nowrap shadow-md"
                : "border-blue-200 text-blue-600 hover:bg-blue-500 hover:text-white whitespace-nowrap shadow-md bg-white/80"
              }
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <main className="container mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <Card key={product.id} className="product-card-hover bg-white/90 backdrop-blur-sm shadow-lg">
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="absolute top-3 right-3 bg-white/90 hover:bg-white border-none shadow-lg backdrop-blur-sm"
                  >
                    <Heart className="h-4 w-4 text-red-400" />
                  </Button>
                  <div className="absolute bottom-3 left-3">
                    <Badge variant="secondary" className="bg-white/90 text-slate-700 shadow-md">
                      {product.category}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <CardTitle className="text-xl font-bold text-slate-800 mb-2 line-clamp-1">
                  {product.name}
                </CardTitle>
                
                <p className="text-sm text-slate-600 mb-3 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-slate-600 ml-1 font-medium">
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>
                </div>
                
                <div className="text-sm text-slate-500 mb-4">
                  Sold by: <span className="font-semibold text-blue-600">{product.seller}</span>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    ${product.price}
                  </span>
                  <Badge variant="outline" className="border-emerald-500 text-emerald-600 bg-emerald-50">
                    Cash on Delivery
                  </Badge>
                </div>
              </CardContent>
              
              <CardFooter className="p-6 pt-0">
                <Button
                  onClick={() => addToCart(product)}
                  className="w-full btn-primary text-white font-semibold"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl max-w-md mx-auto">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">No products found</h3>
              <p className="text-slate-600">Try adjusting your search or filters to find what you're looking for.</p>
            </div>
          </div>
        )}
      </main>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          type={authType}
          userType={userType}
        />
      )}

      {/* Cart Sidebar */}
      <Cart />
    </div>
  )
}

export default Marketplace