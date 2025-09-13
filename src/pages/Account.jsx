import React, { useState } from 'react'
import { User, MapPin, CreditCard, Bell, Recycle, Settings, Edit2, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'

function Account() {
  const { user, containers } = useApp()
  const [activeTab, setActiveTab] = useState('profile')
  const [isEditing, setIsEditing] = useState(false)

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'containers', label: 'Containers', icon: Recycle },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  const getContainerStatus = (status) => {
    switch (status) {
      case 'with_customer':
        return { text: 'With You', color: 'bg-green-100 text-green-700' }
      case 'ready_for_pickup':
        return { text: 'Ready for Pickup', color: 'bg-yellow-100 text-yellow-700' }
      case 'in_transit':
        return { text: 'In Transit', color: 'bg-blue-100 text-blue-700' }
      case 'being_cleaned':
        return { text: 'Being Cleaned', color: 'bg-purple-100 text-purple-700' }
      default:
        return { text: 'Unknown', color: 'bg-stone-100 text-stone-700' }
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
            <div className="p-6 border-b border-stone-200">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-700 font-semibold text-lg">
                    {user?.name?.charAt(0)}
                  </span>
                </div>
                <div>
                  <h2 className="font-semibold text-stone-900">{user?.name}</h2>
                  <p className="text-sm text-stone-600">{user?.email}</p>
                </div>
              </div>
            </div>
            
            <nav className="p-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-sm border border-stone-200">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-stone-900">Profile Information</h3>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="btn-outline inline-flex items-center"
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    {isEditing ? 'Cancel' : 'Edit'}
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={user?.name || ''}
                      disabled={!isEditing}
                      className={`input ${!isEditing ? 'bg-stone-50' : ''}`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={user?.email || ''}
                      disabled={!isEditing}
                      className={`input ${!isEditing ? 'bg-stone-50' : ''}`}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Delivery Address
                    </label>
                    <input
                      type="text"
                      value={user?.address || ''}
                      disabled={!isEditing}
                      className={`input ${!isEditing ? 'bg-stone-50' : ''}`}
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="flex space-x-3">
                    <button className="btn-primary">Save Changes</button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="btn-outline"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Containers Tab */}
            {activeTab === 'containers' && (
              <div className="p-6 space-y-6">
                <h3 className="text-xl font-semibold text-stone-900">My Containers</h3>
                <p className="text-stone-600">
                  Track your reusable containers and their current status
                </p>

                <div className="space-y-4">
                  {containers.map((container) => {
                    const status = getContainerStatus(container.currentStatus)
                    return (
                      <div key={container.containerId} className="border border-stone-200 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="text-2xl">{container.product.image}</div>
                            <div>
                              <h4 className="font-medium text-stone-900">
                                {container.product.name}
                              </h4>
                              <p className="text-sm text-stone-600">
                                Serial: {container.serialNumber}
                              </p>
                              <p className="text-sm text-stone-600">
                                Type: {container.product.containerType}
                              </p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${status.color}`}>
                            {status.text}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {containers.length === 0 && (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-4">📦</div>
                    <h4 className="text-lg font-semibold text-stone-900 mb-2">No containers yet</h4>
                    <p className="text-stone-600">
                      Your reusable containers will appear here after your first order
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Payment Tab */}
            {activeTab === 'payment' && (
              <div className="p-6 space-y-6">
                <h3 className="text-xl font-semibold text-stone-900">Payment Methods</h3>
                
                <div className="space-y-4">
                  <div className="border border-stone-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-sm">
                          ••••
                        </div>
                        <div>
                          <p className="font-medium text-stone-900">•••• •••• •••• 4242</p>
                          <p className="text-sm text-stone-600">Expires 12/25</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                          Default
                        </span>
                        <button className="p-1 text-stone-400 hover:text-stone-600">
                          <Edit2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <button className="btn-primary">Add Payment Method</button>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="p-6 space-y-6">
                <h3 className="text-xl font-semibold text-stone-900">Notification Preferences</h3>
                
                <div className="space-y-4">
                  {[
                    { label: 'Order confirmations', desc: 'Get notified when your order is confirmed' },
                    { label: 'Delivery updates', desc: 'Track your delivery status in real-time' },
                    { label: 'Subscription reminders', desc: 'Reminders before your next scheduled delivery' },
                    { label: 'Container pickup alerts', desc: 'When your empty containers are ready for pickup' },
                    { label: 'Promotional emails', desc: 'Special offers and new product announcements' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-stone-200 last:border-b-0">
                      <div>
                        <p className="font-medium text-stone-900">{item.label}</p>
                        <p className="text-sm text-stone-600">{item.desc}</p>
                      </div>
                      <input
                        type="checkbox"
                        defaultChecked={index < 3}
                        className="w-4 h-4 text-primary-600 bg-stone-100 border-stone-300 rounded focus:ring-primary-500"
                      />
                    </div>
                  ))}
                </div>

                <button className="btn-primary">Save Preferences</button>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="p-6 space-y-6">
                <h3 className="text-xl font-semibold text-stone-900">Account Settings</h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium text-stone-900 mb-4">Account Actions</h4>
                    <div className="space-y-3">
                      <button className="btn-outline w-full justify-start">
                        Change Password
                      </button>
                      <button className="btn-outline w-full justify-start">
                        Download Account Data
                      </button>
                      <button className="btn-outline w-full justify-start">
                        Delete Account
                      </button>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-stone-900 mb-4">Preferences</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-stone-700">Email notifications</span>
                        <input type="checkbox" defaultChecked className="w-4 h-4 text-primary-600" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-stone-700">SMS notifications</span>
                        <input type="checkbox" className="w-4 h-4 text-primary-600" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-stone-700">Marketing communications</span>
                        <input type="checkbox" defaultChecked className="w-4 h-4 text-primary-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Account