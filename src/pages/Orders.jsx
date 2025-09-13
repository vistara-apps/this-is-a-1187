import React, { useState } from 'react'
import { Package, Truck, CheckCircle, Clock, Calendar, MapPin } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { format } from 'date-fns'

function Orders() {
  const { orders } = useApp()
  const [selectedFilter, setSelectedFilter] = useState('all')

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />
      case 'processing':
        return <Package className="w-5 h-5 text-blue-600" />
      case 'out_for_delivery':
        return <Truck className="w-5 h-5 text-purple-600" />
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      default:
        return <Clock className="w-5 h-5 text-stone-600" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700'
      case 'processing':
        return 'bg-blue-100 text-blue-700'
      case 'out_for_delivery':
        return 'bg-purple-100 text-purple-700'
      case 'delivered':
        return 'bg-green-100 text-green-700'
      default:
        return 'bg-stone-100 text-stone-700'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Pending'
      case 'processing':
        return 'Processing'
      case 'out_for_delivery':
        return 'Out for Delivery'
      case 'delivered':
        return 'Delivered'
      default:
        return 'Unknown'
    }
  }

  const filteredOrders = orders.filter(order => {
    if (selectedFilter === 'all') return true
    return order.status === selectedFilter
  })

  const orderStatuses = [
    { value: 'all', label: 'All Orders', count: orders.length },
    { value: 'pending', label: 'Pending', count: orders.filter(o => o.status === 'pending').length },
    { value: 'processing', label: 'Processing', count: orders.filter(o => o.status === 'processing').length },
    { value: 'out_for_delivery', label: 'Out for Delivery', count: orders.filter(o => o.status === 'out_for_delivery').length },
    { value: 'delivered', label: 'Delivered', count: orders.filter(o => o.status === 'delivered').length }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold text-stone-900">Order History</h1>
        <p className="text-xl text-stone-600">
          Track your deliveries and view past orders
        </p>
      </div>

      {/* Status Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
        <div className="flex flex-wrap gap-3">
          {orderStatuses.map((status) => (
            <button
              key={status.value}
              onClick={() => setSelectedFilter(status.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                selectedFilter === status.value
                  ? 'bg-primary-600 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <span>{status.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                selectedFilter === status.value
                  ? 'bg-white bg-opacity-20'
                  : 'bg-stone-200'
              }`}>
                {status.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      {filteredOrders.length > 0 ? (
        <div className="space-y-6">
          {filteredOrders.map((order) => (
            <div key={order.orderId} className="card">
              <div className="space-y-6">
                {/* Order Header */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-semibold text-stone-900">
                        Order #{order.orderId.slice(-8).toUpperCase()}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span>{getStatusText(order.status)}</span>
                      </span>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center text-stone-600 space-y-1 sm:space-y-0 sm:space-x-4">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span className="text-sm">
                          Ordered: {format(order.createdAt, 'MMM d, yyyy')}
                        </span>
                      </div>
                      {order.completedAt && (
                        <div className="flex items-center">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          <span className="text-sm">
                            Delivered: {format(order.completedAt, 'MMM d, yyyy')}
                          </span>
                        </div>
                      )}
                      <div className="flex items-center">
                        <Package className="w-4 h-4 mr-1" />
                        <span className="text-sm capitalize">{order.orderType} order</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-2xl font-bold text-stone-900">${order.totalPrice.toFixed(2)}</div>
                    <div className="text-sm text-stone-600">{order.items.length} items</div>
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="flex items-start space-x-2 bg-stone-50 rounded-lg p-4">
                  <MapPin className="w-5 h-5 text-stone-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-stone-900">Delivery Address</div>
                    <div className="text-stone-600">{order.deliveryAddress}</div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="space-y-3">
                  <h4 className="font-medium text-stone-900">Order Items</h4>
                  <div className="space-y-3">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center space-x-4 bg-stone-50 rounded-lg p-4">
                        <div className="text-2xl">{item.product.image}</div>
                        <div className="flex-1">
                          <div className="font-medium text-stone-900">{item.product.name}</div>
                          <div className="text-sm text-stone-600">
                            {item.quantity} {item.product.unit} • ${item.product.priceUnit.toFixed(3)} per {item.product.unit}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-stone-900">
                            ${item.priceAtPurchase.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Actions */}
                <div className="border-t border-stone-200 pt-4">
                  <div className="flex flex-col sm:flex-row gap-3">
                    {order.status === 'delivered' && (
                      <button className="btn-primary flex-1 sm:flex-none">
                        Reorder Items
                      </button>
                    )}
                    <button className="btn-outline flex-1 sm:flex-none">
                      View Details
                    </button>
                    {order.status !== 'delivered' && (
                      <button className="btn-outline flex-1 sm:flex-none">
                        Track Order
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📋</div>
          <h3 className="text-xl font-semibold text-stone-900 mb-2">
            {selectedFilter === 'all' ? 'No orders yet' : `No ${selectedFilter} orders`}
          </h3>
          <p className="text-stone-600 mb-6">
            {selectedFilter === 'all' 
              ? "Start shopping to see your orders here"
              : "No orders found with this status"
            }
          </p>
          {selectedFilter !== 'all' ? (
            <button
              onClick={() => setSelectedFilter('all')}
              className="btn-primary"
            >
              View All Orders
            </button>
          ) : (
            <button className="btn-primary">
              Start Shopping
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default Orders