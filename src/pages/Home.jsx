import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Leaf, Recycle, Truck, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'

function Home() {
  const { products } = useApp()
  const featuredProducts = products.slice(0, 3)

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-accent-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 leading-tight">
                  Zero-waste refills for your everyday essentials
                </h1>
                <p className="text-xl text-stone-600 leading-relaxed">
                  Delivered locally with reusable containers. Never run out of household essentials while reducing your environmental impact.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/products"
                  className="btn-primary inline-flex items-center justify-center group"
                >
                  Start Shopping
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/subscriptions"
                  className="btn-outline inline-flex items-center justify-center"
                >
                  View Subscriptions
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="grid grid-cols-2 gap-4">
                  {['🫒', '🍯', '🌾', '🧴'].map((emoji, index) => (
                    <div key={index} className="bg-stone-50 rounded-lg p-6 text-center">
                      <div className="text-3xl mb-2">{emoji}</div>
                      <div className="w-full h-2 bg-stone-200 rounded-full">
                        <div className="h-2 bg-primary-500 rounded-full" style={{ width: `${Math.random() * 60 + 40}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900">
            How Pantry Pal Works
          </h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Our sustainable delivery model makes it easy to live zero-waste
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
              <Recycle className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-stone-900">Reusable Containers</h3>
            <p className="text-stone-600">
              All products come in durable, reusable containers. We pick up empties during your next delivery.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto">
              <Truck className="w-8 h-8 text-accent-600" />
            </div>
            <h3 className="text-xl font-semibold text-stone-900">Local Delivery</h3>
            <p className="text-stone-600">
              Products sourced locally when possible, delivered by local drivers to minimize carbon footprint.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-earth-100 rounded-full flex items-center justify-center mx-auto">
              <Leaf className="w-8 h-8 text-earth-600" />
            </div>
            <h3 className="text-xl font-semibold text-stone-900">Automated Refills</h3>
            <p className="text-stone-600">
              Set up subscriptions for your most-used items. Never run out of essentials again.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-stone-900">Featured Products</h2>
          <Link
            to="/products"
            className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center"
          >
            View all
            <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <div key={product.productId} className="card group hover:shadow-lg transition-shadow">
              <div className="text-center space-y-4">
                <div className="text-6xl">{product.image}</div>
                <div>
                  <h3 className="font-semibold text-stone-900 mb-2">{product.name}</h3>
                  <p className="text-sm text-stone-600 mb-3">{product.description}</p>
                  <div className="flex items-center justify-center space-x-2 text-sm">
                    <span className="font-medium text-stone-900">
                      ${product.priceUnit.toFixed(3)} per {product.unit}
                    </span>
                    {product.locallySourced && (
                      <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs font-medium">
                        Local
                      </span>
                    )}
                  </div>
                </div>
                <Link
                  to="/products"
                  className="btn-primary w-full group-hover:bg-primary-700 transition-colors"
                >
                  Add to Cart
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold">Making a Difference</h2>
            <p className="text-xl text-primary-100">
              Join thousands of customers reducing waste together
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">12,500+</div>
              <div className="text-primary-100">Plastic containers saved</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">8,900</div>
              <div className="text-primary-100">Happy customers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">45</div>
              <div className="text-primary-100">Local suppliers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">2.3 tons</div>
              <div className="text-primary-100">CO₂ saved monthly</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: 'Emily Chen',
              review: 'Love the convenience and knowing I\'m reducing waste. The containers are beautiful too!',
              rating: 5
            },
            {
              name: 'Marcus Johnson',
              review: 'Never thought zero-waste could be this easy. The subscription service is perfect.',
              rating: 5
            },
            {
              name: 'Sarah Williams',
              review: 'Great quality products and the local sourcing makes me feel good about every purchase.',
              rating: 5
            }
          ].map((testimonial, index) => (
            <div key={index} className="card">
              <div className="space-y-4">
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-stone-600 italic">"{testimonial.review}"</p>
                <div className="font-medium text-stone-900">- {testimonial.name}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home