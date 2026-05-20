'use client'

import { useCart } from '../context/CartContext'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { X, Minus, Plus, ShoppingBag, Truck } from 'lucide-react'

const Cart = () => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getCartTotal, 
    isOpen, 
    setIsOpen 
  } = useCart()

  if (!isOpen) return null

  const handleCheckout = () => {
    toast.success('Order placed successfully!', {
      description: 'Your items will be delivered with Cash on Delivery.'
    })
    clearCart()
    setIsOpen(false)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-end z-50">
      <div className="bg-white h-full w-full max-w-md flex flex-col shadow-xl">
        <div className="flex items-center justify-between p-4 border-b border-primary/20">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-primary">Shopping Cart</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(false)}
            aria-label="Close cart"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="h-12 w-12 text-charcoal/30 mx-auto mb-4" />
              <p className="text-charcoal/70">Your cart is empty</p>
              <p className="text-sm text-charcoal/50 mt-2">Add some products to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map(item => (
                <Card key={item.id} className="border-primary/20">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-charcoal line-clamp-2">
                          {item.name}
                        </h3>
                        <p className="text-sm text-charcoal/70">
                          by {item.seller}
                        </p>
                        <p className="text-lg font-bold text-primary mt-1">
                          ${item.price}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700"
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="h-8 w-8 p-0 border-primary/20"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span
                          className="text-sm font-medium w-8 text-center"
                          role="status"
                          aria-live="polite"
                          aria-label={`Current quantity: ${item.quantity}`}
                        >
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="h-8 w-8 p-0 border-primary/20"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <p className="font-semibold text-primary">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-primary/20 p-4 space-y-4">
            <div className="flex items-center justify-between text-lg font-semibold text-primary">
              <span>Total:</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-green-600 bg-green-50 p-2 rounded">
              <Truck className="h-4 w-4" />
              <span>Cash on Delivery Available</span>
            </div>
            
            <div className="space-y-2">
              <Button
                onClick={handleCheckout}
                className="w-full bg-primary hover:bg-primary/90"
              >
                Place Order (COD)
              </Button>
              <Button
                variant="outline"
                onClick={clearCart}
                className="w-full border-primary text-primary hover:bg-primary hover:text-white"
              >
                Clear Cart
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart