import './globals.css'
import { AuthProvider } from '../context/AuthContext'
import { CartProvider } from '../context/CartContext'
import { Toaster } from '@/components/ui/sonner'

export const metadata = {
  title: 'MarketPlace - Multi-Vendor E-commerce',
  description: 'A comprehensive multi-vendor e-commerce platform with seller dashboard and admin panel',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CartProvider>
            {children}
            <Toaster position="top-center" richColors closeButton />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}