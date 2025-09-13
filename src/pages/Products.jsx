import React, { useState } from 'react'
import { Search, Filter, Plus, Minus, Leaf } from 'lucide-react'
import { useApp } from '../context/AppContext'

function Products() {
  const { products, addToCart, cart } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showLocalOnly, setShowLocalOnly] = useState(false)
  const [quantities, setQuantities] = useState({})

  // Get unique categories
  const categories = ['all', ...new Set(products.map(p => p.category))]

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesLocal = !showLocalOnly || product.locallySourced
    
    return matchesSearch && matchesCategory && matchesLocal
  })

  const getQuantity = (productId) => quantities[productId] || 100

  const setQuantity = (productId, quantity) => {
    setQuantities(prev => ({ ...prev, [productId]: Math.max(1, quantity) }))
  }

  const handleAddToCart = (product) => {
    const quantity = getQuantity(product.productId)
    addToCart(product, quantity)
    
    // Show feedback
    const button = document.getElementById(`add-${product.productId}`)
    if (button) {
      const originalText = button.textContent
      button.textContent = 'Added!'
      button.classList.add('bg-green-600')
      setTimeout(() => {
        button.textContent = originalText
        button.classList.remove('bg-green-600')
      }, 1000)
    }
  }

  const getCartQuantity = (productId) => {
    const cartItem = cart.find(item => item.productId === productId)
    return cartItem ? cartItem.quantity : 0
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-stone-900">Products</h1>
        <p className="text-xl text-stone-600">
          Sustainable household essentials in reusable containers
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input pl-10 appearance-none bg-white"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          {/* Local Only Toggle */}
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="localOnly"
              checked={showLocalOnly}
              onChange={(e) => setShowLocalOnly(e.target.checked)}
              className="w-4 h-4 text-primary-600 bg-stone-100 border-stone-300 rounded focus:ring-primary-500"
            />
            <label htmlFor="localOnly" className="text-sm font-medium text-stone-700 flex items-center">
              <Leaf className="w-4 h-4 mr-1 text-primary-600" />
              Local only
            </label>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-end">
            <span className="text-sm text-stone-600">
              {filteredProducts.length} products found
            </span>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => {
          const quantity = getQuantity(product.productId)
          const totalPrice = (product.priceUnit * quantity).toFixed(2)
          const cartQuantity = getCartQuantity(product.productId)

          return (
            <div key={product.productId} className="card group hover:shadow-lg transition-all duration-200">
              <div className="space-y-4">
                {/* Product Image & Info */}
                <div className="text-center space-y-3">
                  <div className="text-5xl">{product.image}</div>
                  <div>
                    <h3 className="font-semibold text-stone-900 mb-1">{product.name}</h3>
                    <p className="text-sm text-stone-600 mb-2">{product.description}</p>
                    <div className="flex items-center justify-center gap-2 flex-wrap">
                      <span className="text-xs text-stone-500 bg-stone-100 px-2 py-1 rounded-full">
                        {product.containerType}
                      </span>
                      {product.locallySourced && (
                        <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full font-medium">
                          Local
                        </span>
                      )}
                      {!product.inStock && (
                        <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                          Out of Stock
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quantity Selector */}
                <div className="space-y-3">
                  <div className="flex items-center justify-center space-x-3">
                    <button
                      onClick={() => setQuantity(product.productId, quantity - 10)}
                      className="w-8 h-8 bg-stone-100 hover:bg-stone-200 rounded-full flex items-center justify-center transition-colors"
                      disabled={quantity <= 10}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    
                    <div className="text-center min-w-[80px]">
                      <div className="font-medium text-stone-900">
                        {quantity} {product.unit}
                      </div>
                      <div className="text-sm text-stone-600">
                        ${totalPrice}
                      </div>
                    </div>
                    
                    <button
                      onClick={() => setQuantity(product.productId, quantity + 10)}
                      className="w-8 h-8 bg-stone-100 hover:bg-stone-200 rounded-full flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-center text-xs text-stone-500">
                    ${product.priceUnit.toFixed(3)} per {product.unit}
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  id={`add-${product.productId}`}
                  onClick={() => handleAddToCart(product)}
                  disabled={!product.inStock}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                    product.inStock
                      ? 'bg-primary-600 hover:bg-primary-700 text-white'
                      : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                  }`}
                >
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>

                {/* Cart Status */}
                {cartQuantity > 0 && (
                  <div className="text-center text-sm text-primary-600 font-medium">
                    {cartQuantity} {product.unit} in cart
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-stone-900 mb-2">No products found</h3>
          <p className="text-stone-600 mb-6">
            Try adjusting your search or filter criteria
          </p>
          <button
            onClick={() => {
              setSearchTerm('')
              setSelectedCategory('all')
              setShowLocalOnly(false)
            }}
            className="btn-primary"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  )
}

export default Products