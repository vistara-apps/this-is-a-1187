import React, { useState } from 'react'
import { Calendar, Package, Pause, Play, Settings, Plus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { format, addDays, addWeeks, addMonths } from 'date-fns'

function Subscriptions() {
  const { subscriptions, products, createSubscription, cart, dispatch } = useApp()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedFrequency, setSelectedFrequency] = useState('weekly')

  const handleCreateSubscription = () => {
    if (cart.length === 0) return
    
    const subscriptionItems = cart.map(item => ({
      productId: item.productId,
      quantity: item.quantity,
      product: item.product
    }))
    
    createSubscription(subscriptionItems, selectedFrequency)
    setShowCreateModal(false)
  }

  const getNextDeliveryDate = (frequency, currentDate = new Date()) => {
    switch (frequency) {
      case 'weekly':
        return addWeeks(currentDate, 1)
      case 'biweekly':
        return addWeeks(currentDate, 2)
      case 'monthly':
        return addMonths(currentDate, 1)
      default:
        return addWeeks(currentDate, 1)
    }
  }

  const updateSubscriptionStatus = (subscriptionId, isActive) => {
    dispatch({
      type: 'UPDATE_SUBSCRIPTION',
      payload: {
        ...subscriptions.find(s => s.subscriptionId === subscriptionId),
        isActive
      }
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-stone-900">Subscriptions</h1>
          <p className="text-xl text-stone-600">
            Manage your automated deliveries
          </p>
        </div>
        
        <button
          onClick={() => setShowCreateModal(true)}
          disabled={cart.length === 0}
          className={`btn-primary inline-flex items-center ${
            cart.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Subscription
        </button>
      </div>

      {/* Active Subscriptions */}
      {subscriptions.length > 0 ? (
        <div className="space-y-6">
          {subscriptions.map((subscription) => (
            <div key={subscription.subscriptionId} className="card">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-xl font-semibold text-stone-900">
                        {subscription.orderFrequency.charAt(0).toUpperCase() + subscription.orderFrequency.slice(1)} Subscription
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        subscription.isActive
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {subscription.isActive ? 'Active' : 'Paused'}
                      </span>
                    </div>
                    <div className="flex items-center text-stone-600 space-x-4">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span className="text-sm">
                          Next delivery: {format(subscription.nextDeliveryDate, 'MMM d, yyyy')}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Package className="w-4 h-4 mr-1" />
                        <span className="text-sm">{subscription.items.length} items</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateSubscriptionStatus(subscription.subscriptionId, !subscription.isActive)}
                      className={`p-2 rounded-lg transition-colors ${
                        subscription.isActive
                          ? 'text-yellow-600 hover:bg-yellow-50'
                          : 'text-green-600 hover:bg-green-50'
                      }`}
                      title={subscription.isActive ? 'Pause subscription' : 'Resume subscription'}
                    >
                      {subscription.isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </button>
                    <button className="p-2 text-stone-600 hover:bg-stone-50 rounded-lg transition-colors">
                      <Settings className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-3">
                  <h4 className="font-medium text-stone-900">Items in this subscription:</h4>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {subscription.items.map((item, index) => (
                      <div key={index} className="bg-stone-50 rounded-lg p-4 flex items-center space-x-3">
                        <div className="text-2xl">{item.product.image}</div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-stone-900 truncate">{item.product.name}</div>
                          <div className="text-sm text-stone-600">
                            {item.quantity} {item.product.unit} • ${(item.product.priceUnit * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total */}
                <div className="border-t border-stone-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-stone-900">Total per delivery:</span>
                    <span className="text-xl font-bold text-stone-900">
                      ${subscription.items.reduce((sum, item) => sum + (item.product.priceUnit * item.quantity), 0).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📦</div>
          <h3 className="text-xl font-semibold text-stone-900 mb-2">No subscriptions yet</h3>
          <p className="text-stone-600 mb-6">
            Create your first subscription to never run out of essentials
          </p>
          <div className="space-y-4">
            <button
              onClick={() => setShowCreateModal(true)}
              disabled={cart.length === 0}
              className={`btn-primary ${cart.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              Create Subscription
            </button>
            {cart.length === 0 && (
              <p className="text-sm text-stone-500">
                Add items to your cart first to create a subscription
              </p>
            )}
          </div>
        </div>
      )}

      {/* Create Subscription Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-stone-900">Create Subscription</h3>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-stone-400 hover:text-stone-600"
                >
                  ✕
                </button>
              </div>

              {/* Cart Items */}
              <div className="space-y-4">
                <h4 className="font-medium text-stone-900">Items to include:</h4>
                <div className="space-y-3 max-h-40 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.productId} className="flex items-center space-x-3 bg-stone-50 rounded-lg p-3">
                      <div className="text-xl">{item.product.image}</div>
                      <div className="flex-1">
                        <div className="font-medium text-stone-900">{item.product.name}</div>
                        <div className="text-sm text-stone-600">
                          {item.quantity} {item.product.unit}
                        </div>
                      </div>
                      <div className="text-sm font-medium text-stone-900">
                        ${(item.product.priceUnit * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Frequency Selection */}
              <div className="space-y-3">
                <h4 className="font-medium text-stone-900">Delivery frequency:</h4>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'weekly', label: 'Weekly', desc: 'Every 7 days' },
                    { value: 'biweekly', label: 'Bi-weekly', desc: 'Every 14 days' },
                    { value: 'monthly', label: 'Monthly', desc: 'Every 30 days' }
                  ].map((freq) => (
                    <button
                      key={freq.value}
                      onClick={() => setSelectedFrequency(freq.value)}
                      className={`p-3 rounded-lg border text-center transition-colors ${
                        selectedFrequency === freq.value
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <div className="font-medium">{freq.label}</div>
                      <div className="text-xs text-stone-600">{freq.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Total */}
              <div className="border-t border-stone-200 pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-medium text-stone-900">Total per delivery:</span>
                  <span className="text-xl font-bold text-stone-900">
                    ${cart.reduce((sum, item) => sum + (item.product.priceUnit * item.quantity), 0).toFixed(2)}
                  </span>
                </div>
                
                <div className="text-sm text-stone-600 mb-4">
                  Next delivery: {format(getNextDeliveryDate(selectedFrequency), 'MMM d, yyyy')}
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="btn-outline flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateSubscription}
                    className="btn-primary flex-1"
                  >
                    Create Subscription
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Subscriptions