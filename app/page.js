'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, ShoppingCart, User, Star, Filter, Heart } from 'lucide-react'
import { toast } from 'sonner'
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
  const { addToCart: addToCartRaw, getCartItemsCount, setIsOpen } = useCart()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authType, setAuthType] = useState('login')
  const [userType, setUserType] = useState('buyer')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [filteredProducts, setFilteredProducts] = useState(mockProducts)

  const categories = ['All', 'Electronics', 'Fashion', 'Home & Kitchen', 'Sports & Fitness', 'Books & Media', 'Automotive', 'Health & Beauty', 'Toys & Games', 'Gifts']

  const addToCart = (product) => {
    addToCartRaw(product)
    toast.success(`${product.name} added to cart`)
  }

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
        <div className="container mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Brand */}
            <div className="flex items-center space-x-2 md:space-x-4">
              <h1 className="text-xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MarketPlace
              </h1>
              <Badge className="category-badge shadow-lg text-xs md:text-sm">Multi-Vendor</Badge>
            </div>

            {/* Search Bar - Hidden on small screens, shown on md+ */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" aria-hidden="true" />
                <Input
                  placeholder="Search products or sellers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-blue-200 focus:border-blue-500 bg-white/80 backdrop-blur-sm shadow-lg"
                  aria-label="Search products or sellers"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2 md:space-x-4">
              {/* Cart Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsOpen(true)}
                className="relative border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white shadow-lg bg-white/80 backdrop-blur-sm"
                aria-label={`Open shopping cart, ${getCartItemsCount()} items`}
              >
                <ShoppingCart className="h-4 w-4 md:mr-2" aria-hidden="true" />
                <span className="hidden sm:inline">Cart</span> ({getCartItemsCount()})
              </Button>

              {user ? (
                <div className="hidden md:flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg">
                  <User className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  <span className="text-slate-700 font-medium">{user.name}</span>
                </div>
              ) : (
                <div className="flex space-x-1 md:space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAuth('login', 'buyer')}
                    className="border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white shadow-lg bg-white/80 backdrop-blur-sm px-2 md:px-3"
                  >
                    <span className="hidden sm:inline">Login</span>
                    <span className="sm:hidden">In</span>
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleAuth('signup', 'seller')}
                    className="btn-primary shadow-lg px-2 md:px-3 text-xs md:text-sm"
                  >
                    <span className="hidden sm:inline">Become Seller</span>
                    <span className="sm:hidden">Sell</span>
                  </Button>
                </div>
              )}
            </div>
          </div>
          
          {/* Mobile Search Bar */}
          <div className="md:hidden mt-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" aria-hidden="true" />
              <Input
                placeholder="Search products or sellers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-blue-200 focus:border-blue-500 bg-white/80 backdrop-blur-sm shadow-lg w-full"
                aria-label="Search products or sellers"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-gradient py-12 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent mb-4 md:mb-6 leading-tight">
            Discover Amazing Products
          </h2>
          <p className="text-lg md:text-xl text-slate-600 mb-6 md:mb-8 max-w-2xl mx-auto leading-relaxed px-4">
            Shop from thousands of verified sellers offering unique products with secure cash on delivery
          </p>
          
          {!user && (
            <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4 mb-6 md:mb-8 px-4">
              <Button
                size="lg"
                onClick={() => handleAuth('signup', 'buyer')}
                className="btn-primary text-white px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-semibold shadow-xl w-full sm:w-auto"
              >
                Start Shopping
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => handleAuth('signup', 'seller')}
                className="border-2 border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-semibold shadow-xl bg-white/80 backdrop-blur-sm w-full sm:w-auto"
              >
                Become a Seller
              </Button>
            </div>
          )}

          {/* Quick Role Access */}
          <div className="flex justify-center space-x-4 md:space-x-6 text-sm">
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

      {/* Categories Showcase */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2 md:mb-4">
              Shop by Category
            </h2>
            <p className="text-lg md:text-xl text-slate-600">Discover products across all categories</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-6">
            {categoryShowcase.map((category, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl md:rounded-2xl aspect-square mb-2 md:mb-4 shadow-lg">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-80 group-hover:opacity-70 transition-opacity`}></div>
                  <div className="absolute inset-0 flex items-center justify-center p-2">
                    <div className="text-center text-white">
                      <h3 className="font-bold text-sm md:text-lg mb-1 leading-tight">{category.name}</h3>
                      <p className="text-xs md:text-sm opacity-90">{category.count}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-8 md:mb-12">
            <div className="text-center sm:text-left mb-4 sm:mb-0">
              <h2 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                Featured Products
              </h2>
              <p className="text-lg md:text-xl text-slate-600">Hand-picked products just for you</p>
            </div>
            <Button variant="outline" className="border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white text-sm md:text-base">
              View All
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {mockProducts.filter(p => p.isFeatured).map(product => (
              <Card key={product.id} className="product-card-hover bg-white/90 backdrop-blur-sm shadow-lg">
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden rounded-t-xl">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-40 md:h-48 object-cover transition-transform duration-300 hover:scale-105"
                    />
                    {product.discount && (
                      <Badge className="absolute top-2 md:top-3 left-2 md:left-3 bg-red-500 text-white shadow-lg text-xs md:text-sm">
                        -{product.discount}%
                      </Badge>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      className="absolute top-2 md:top-3 right-2 md:right-3 bg-white/90 hover:bg-white border-none shadow-lg backdrop-blur-sm p-1.5 md:p-2"
                      aria-label={`Add ${product.name} to favorites`}
                    >
                      <Heart className="h-3 w-3 md:h-4 md:w-4 text-red-400" aria-hidden="true" />
                    </Button>
                  </div>
                </CardHeader>
                
                <CardContent className="p-3 md:p-4">
                  <CardTitle className="text-sm md:text-lg font-bold text-slate-800 mb-2 line-clamp-1">
                    {product.name}
                  </CardTitle>
                  
                  <div className="flex items-center mb-2">
                    <Star className="h-3 w-3 md:h-4 md:w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                    <span className="text-xs md:text-sm text-slate-600 ml-1 font-medium">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1 md:space-x-2">
                      <span className="text-lg md:text-2xl font-bold text-blue-600">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs md:text-sm text-slate-400 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    {product.fastDelivery && (
                      <Badge variant="outline" className="border-green-500 text-green-600 text-xs">
                        Fast Delivery
                      </Badge>
                    )}
                  </div>
                </CardContent>
                
                <CardFooter className="p-3 md:p-4 pt-0">
                  <Button
                    onClick={() => addToCart(product)}
                    className="w-full btn-primary text-white font-semibold text-xs md:text-sm"
                    disabled={!product.inStock}
                  >
                    <ShoppingCart className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" aria-hidden="true" />
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Top Sellers */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Top Sellers
            </h2>
            <p className="text-xl text-slate-600">Shop from our verified top-rated sellers</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topSellers.map(seller => (
              <Card key={seller.id} className="product-card-hover bg-white shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="relative w-20 h-20 mx-auto mb-4">
                    <img
                      src={seller.image}
                      alt={seller.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                    {seller.verified && (
                      <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white rounded-full p-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-bold text-slate-800 mb-1">{seller.name}</h3>
                  <p className="text-sm text-slate-600 mb-3">{seller.description}</p>
                  
                  <div className="flex items-center justify-center mb-2">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                    <span className="text-sm font-medium ml-1">{seller.rating}</span>
                  </div>
                  
                  <p className="text-sm text-slate-500">{seller.products} products</p>
                </CardContent>
                
                <CardFooter className="p-4 pt-0">
                  <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white">
                    Visit Store
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Today's Deals */}
      <section className="py-16 bg-gradient-to-r from-red-500 to-pink-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Today's Hot Deals</h2>
            <p className="text-xl opacity-90">Limited time offers - Don't miss out!</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="text-6xl font-bold mb-2">25%</div>
              <div className="text-xl font-semibold mb-2">OFF</div>
              <div className="text-sm opacity-80">Electronics & Gadgets</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="text-6xl font-bold mb-2">FREE</div>
              <div className="text-xl font-semibold mb-2">SHIPPING</div>
              <div className="text-sm opacity-80">Orders above $99</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="text-6xl font-bold mb-2">30%</div>
              <div className="text-xl font-semibold mb-2">OFF</div>
              <div className="text-sm opacity-80">Fashion & Clothing</div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="flex items-center space-x-3 md:space-x-4 overflow-x-auto bg-white/80 backdrop-blur-sm rounded-xl md:rounded-2xl p-3 md:p-4 shadow-lg scrollbar-hide">
          <Filter className="h-4 w-4 md:h-5 md:w-5 text-blue-600 flex-shrink-0" aria-hidden="true" />
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={`${selectedCategory === category 
                ? "btn-primary whitespace-nowrap shadow-md text-xs md:text-sm px-3 md:px-4"
                : "border-blue-200 text-blue-600 hover:bg-blue-500 hover:text-white whitespace-nowrap shadow-md bg-white/80 text-xs md:text-sm px-3 md:px-4"
              } flex-shrink-0`}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <main className="container mx-auto px-4 pb-8 md:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {filteredProducts.map(product => (
            <Card key={product.id} className="product-card-hover bg-white/90 backdrop-blur-sm shadow-lg">
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 md:h-56 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="absolute top-2 md:top-3 right-2 md:right-3 bg-white/90 hover:bg-white border-none shadow-lg backdrop-blur-sm p-1.5 md:p-2"
                    aria-label={`Add ${product.name} to favorites`}
                  >
                    <Heart className="h-3 w-3 md:h-4 md:w-4 text-red-400" aria-hidden="true" />
                  </Button>
                  <div className="absolute bottom-2 md:bottom-3 left-2 md:left-3">
                    <Badge variant="secondary" className="bg-white/90 text-slate-700 shadow-md text-xs">
                      {product.category}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-4 md:p-6">
                <CardTitle className="text-lg md:text-xl font-bold text-slate-800 mb-2 line-clamp-1">
                  {product.name}
                </CardTitle>
                
                <p className="text-sm text-slate-600 mb-3 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    <Star className="h-3 w-3 md:h-4 md:w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                    <span className="text-xs md:text-sm text-slate-600 ml-1 font-medium">
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>
                </div>
                
                <div className="text-xs md:text-sm text-slate-500 mb-4">
                  Sold by: <span className="font-semibold text-blue-600">{product.seller}</span>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      ${product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs md:text-sm text-slate-400 line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                  <Badge variant="outline" className="border-emerald-500 text-emerald-600 bg-emerald-50 text-xs">
                    Cash on Delivery
                  </Badge>
                </div>
              </CardContent>
              
              <CardFooter className="p-4 md:p-6 pt-0">
                <Button
                  onClick={() => addToCart(product)}
                  className="w-full btn-primary text-white font-semibold text-sm md:text-base"
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="h-3 w-3 md:h-4 md:w-4 mr-2" aria-hidden="true" />
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl max-w-md mx-auto">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-10 w-10 text-white" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">No products found</h3>
              <p className="text-slate-600">Try adjusting your search or filters to find what you're looking for.</p>
            </div>
          </div>
        )}
      </main>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated with Latest Deals</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and never miss out on exclusive offers and new product launches
          </p>
          
          <div className="flex max-w-md mx-auto">
            <Input
              placeholder="Enter your email address"
              className="flex-1 bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder:text-white/70"
              aria-label="Email address for newsletter"
            />
            <Button className="ml-2 bg-white text-blue-600 hover:bg-gray-100 font-semibold">
              Subscribe
            </Button>
          </div>
          
          <div className="flex justify-center space-x-6 mt-8">
            <div className="text-center">
              <div className="text-2xl font-bold">50K+</div>
              <div className="text-sm opacity-80">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">1000+</div>
              <div className="text-sm opacity-80">Verified Sellers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">100K+</div>
              <div className="text-sm opacity-80">Products</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                MarketPlace
              </h3>
              <p className="text-slate-300 mb-4">
                Your trusted multi-vendor marketplace for quality products with secure cash on delivery.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity" aria-label="Follow us on Facebook">
                  <span className="text-xs" aria-hidden="true">f</span>
                </a>
                <a href="#" className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity" aria-label="Follow us on Twitter">
                  <span className="text-xs" aria-hidden="true">t</span>
                </a>
                <a href="#" className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity" aria-label="Follow us on Instagram">
                  <span className="text-xs" aria-hidden="true">ig</span>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">For Sellers</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-white transition-colors">Sell on MarketPlace</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Seller Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Seller Guidelines</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Fee Structure</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Seller Support</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center">
                  <span className="mr-2" aria-hidden="true">📞</span> +1 (555) 123-4567
                </li>
                <li className="flex items-center">
                  <span className="mr-2" aria-hidden="true">✉️</span> support@marketplace.com
                </li>
                <li className="flex items-center">
                  <span className="mr-2" aria-hidden="true">💬</span> 24/7 Live Chat
                </li>
                <li className="flex items-center">
                  <span className="mr-2" aria-hidden="true">🕒</span> Mon-Sun: 9AM-10PM
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">
              © 2024 MarketPlace. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>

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
