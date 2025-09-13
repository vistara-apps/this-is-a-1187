import React, { useState } from 'react'
import { ArrowLeft, ShoppingCart, CreditCard, MapPin, Calendar, Package } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Checkout() {
  const { cart, user, createOrder, createSubscription } = useApp()
  const [orderType, setOrderType] = useState('on-demand')
  const [subscriptionFrequency, setSubscriptionFrequency] = useState('weekly')
  const [deliveryDate, setDeliveryDate] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const subtotal = cart.reduce((sum, item) => sum + (item.product.priceUnit * item.quantity), 0)
  const deliveryFee = orderType === 'on-demand' ? 5.99 : 0
  const total = subtotal + deliveryFee

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return
    
    setIsProcessing(true)
    
    try {
      if (orderType === 'subscription') {
        await createSubscription(cart.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          product: item.product
        })), subscriptionFrequency)
      } else {
        await createOrder(cart.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          priceAtPurchase: item.product.priceUnit * item.quantity,
          product: item.product
        })), orderType)
      }
      
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      alert(`${orderType === 'subscription' ? 'Subscription' : 'Order'} placed successfully!`)
    } catch (error) {
      alert('Something went wrong. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold text-stone-900 mb-2">Your cart is empty</h2>
          <p className="text-stone-600 mb-6">
            Add some items to your cart to continue with checkout
          </p>
          <Link to="/products" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <div className="flex items-center space-x-4">
            <Link to="/products" className="p-2 hover:bg-stone-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-3xl font-bold text-stone-900">Checkout</h1>
          </div>

          {/* Order Type Selection */}
          <div className="card">
            <h3 className="text-lg font-semibold text-stone-900 mb-4">Order Type</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <button
                onClick={() => setOrderType('on-demand')}
                className={`p-4 rounded-lg border transition-colors text-left ${
                  orderType === 'on-demand'
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <Package className="w-5 h-5" />
                  <span className="font-medium">One-time Order</span>
                </div>
                <p className="text-sm opacity-80">
                  Get your items delivered once with a delivery fee
                </p>
                <p className="text-sm font-medium mt-2">Delivery fee: $5.99</p>
              </button>

              <button
                onClick={() => setOrderType('subscription')}
                className={`p-4 rounded-lg border transition-colors text-left ${
                  orderType === 'subscription'
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <Calendar className="w-5 h-5" />
                  <span className="font-medium">Subscription</span>
                </div>
                <p className="text-sm opacity-80">
                  Get regular deliveries with no delivery fees
                </p>
                <p className="text-sm font-medium mt-2">Free delivery</p>
              </button>
            </div>

            {orderType === 'subscription' && (
              <div className="mt-4 pt-4 border-t border-stone-200">
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Delivery Frequency
                </label>
                <select
                  value={subscriptionFrequency}
                  onChange={(e) => setSubscriptionFrequency(e.target.value)}
                  className="input"
                >
                  <option value="weekly">Weekly</option>
                  <option value="biweekly">Bi-weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            )}
          </div>

          {/* Delivery Information */}
          <div className="card">
            <h3 className="text-lg font-semibold text-stone-900 mb-4">Delivery Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Delivery Address
                </label>
                <div className="flex items-start space-x-3 p-3 bg-stone-50 rounded-lg">
                  <MapPin className="w-5 h-5 text-stone-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-stone-900">{user?.name}</p>
                    <p className="text-stone-600">{user?.address}</p>
                  </div>
                </div>
              </div>

              {orderType === 'on-demand' && (
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    Preferred Delivery Date
                  </label>
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="input"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Payment Method */}
          <div className="card">
            <h3 className="text-lg font-semibold text-stone-900 mb-4">Payment Method</h3>
            
            <div className="flex items-center space-x-3 p-3 bg-stone-50 rounded-lg">
              <CreditCard className="w-5 h-5 text-stone-600" />
              <div>
                <p className="font-medium text-stone-900">•••• •••• •••• 4242</p>
                <p className="text-sm text-stone-600">Expires 12/25</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card sticky top-8">
            <h3 className="text-lg font-semibold text-stone-900 mb-4 flex items-center">
              <ShoppingCart className="w-5 h-5 mr-2" />
              Order Summary
            </h3>

            {/* Cart Items */}
            <div className="space-y-3 mb-6">
              {cart.map((item) => (
                <div key={item.productId} className="flex items-center space-x-3">
                  <div className="text-lg">{item.product.image}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-stone-900 truncate">{item.product.name}</p>
                    <p className="text-sm text-stone-600">
                      {item.quantity} {item.product.unit}
                    </p>
                  </div>
                  <p className="font-medium text-stone-900">
                    ${(item.product.priceUnit * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Pricing */}
            <div className="space-y-2 border-t border-stone-200 pt-4">
              <div className="flex justify-between">
                <span className="text-stone-600">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              
              {deliveryFee > 0 && (
                <div className="flex justify-between">
                  <span className="text-stone-600">Delivery fee</span>
                  <span className="font-medium">${deliveryFee.toFixed(2)}</span>
                </div>
              )}
              
              <div className="flex justify-between text-lg font-bold border-t border-stone-200 pt-2">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Order Type Info */}
            <div className="mt-4 p-3 bg-primary-50 rounded-lg">
              <p className="text-sm text-primary-700">
                {orderType === 'subscription' 
                  ? `You'll be charged $${subtotal.toFixed(2)} every ${subscriptionFrequency === 'biweekly' ? 'two weeks' : subscriptionFrequency.replace('ly', '')}`
                  : 'One-time payment including delivery fee'
                }
              </p>
            </div>

            {/* Place Order Button */}
            <button
              onClick={handlePlaceOrder}
              disabled={isProcessing}
              className={`w-full mt-6 py-4 px-6 rounded-lg font-medium transition-colors ${
                isProcessing
                  ? 'bg-stone-300 text-stone-500 cursor-not-allowed'
                  : 'bg-primary-600 hover:bg-primary-700 text-white'
              }`}
            >
              {isProcessing 
                ? 'Processing...' 
                : orderType === 'subscription' 
                  ? 'Create Subscription' 
                  : 'Place Order'
              }
            </button>

            <p className="text-xs text-stone-500 text-center mt-3">
              By placing this order, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout