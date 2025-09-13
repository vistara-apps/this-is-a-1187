import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  cart: [],
  subscriptions: [],
  orders: [],
  products: [],
  containers: [],
  isAuthenticated: false,
  loading: false
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    
    case 'SET_USER':
      return { ...state, user: action.payload, isAuthenticated: !!action.payload }
    
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload }
    
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.productId === action.payload.productId)
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.productId === action.payload.productId
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          )
        }
      }
      return { ...state, cart: [...state.cart, action.payload] }
    
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.productId !== action.payload) }
    
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.productId === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      }
    
    case 'CLEAR_CART':
      return { ...state, cart: [] }
    
    case 'SET_SUBSCRIPTIONS':
      return { ...state, subscriptions: action.payload }
    
    case 'ADD_SUBSCRIPTION':
      return { ...state, subscriptions: [...state.subscriptions, action.payload] }
    
    case 'UPDATE_SUBSCRIPTION':
      return {
        ...state,
        subscriptions: state.subscriptions.map(sub =>
          sub.subscriptionId === action.payload.subscriptionId ? action.payload : sub
        )
      }
    
    case 'SET_ORDERS':
      return { ...state, orders: action.payload }
    
    case 'ADD_ORDER':
      return { ...state, orders: [action.payload, ...state.orders] }
    
    case 'SET_CONTAINERS':
      return { ...state, containers: action.payload }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Initialize mock data
  useEffect(() => {
    // Mock products data
    const mockProducts = [
      {
        productId: '1',
        name: 'Organic Olive Oil',
        description: 'Extra virgin olive oil from local farms',
        unit: 'ml',
        priceUnit: 0.02,
        containerType: 'Glass Bottle',
        category: 'Cooking Oils',
        image: '🫒',
        inStock: true,
        locallySourced: true
      },
      {
        productId: '2',
        name: 'Jasmine Rice',
        description: 'Premium jasmine rice, locally sourced',
        unit: 'g',
        priceUnit: 0.003,
        containerType: 'Reusable Jar',
        category: 'Grains',
        image: '🍚',
        inStock: true,
        locallySourced: true
      },
      {
        productId: '3',
        name: 'All-Purpose Flour',
        description: 'Organic wheat flour for all your baking needs',
        unit: 'g',
        priceUnit: 0.002,
        containerType: 'Reusable Container',
        category: 'Baking',
        image: '🌾',
        inStock: true,
        locallySourced: false
      },
      {
        productId: '4',
        name: 'Eco Laundry Detergent',
        description: 'Plant-based laundry detergent concentrate',
        unit: 'ml',
        priceUnit: 0.015,
        containerType: 'Refill Bottle',
        category: 'Cleaning',
        image: '🧴',
        inStock: true,
        locallySourced: true
      },
      {
        productId: '5',
        name: 'Natural Shampoo',
        description: 'Sulfate-free shampoo with organic ingredients',
        unit: 'ml',
        priceUnit: 0.025,
        containerType: 'Pump Bottle',
        category: 'Personal Care',
        image: '🧴',
        inStock: true,
        locallySourced: true
      },
      {
        productId: '6',
        name: 'Organic Honey',
        description: 'Raw honey from local beekeepers',
        unit: 'g',
        priceUnit: 0.01,
        containerType: 'Glass Jar',
        category: 'Sweeteners',
        image: '🍯',
        inStock: true,
        locallySourced: true
      }
    ]

    dispatch({ type: 'SET_PRODUCTS', payload: mockProducts })

    // Mock user (simulate logged in user)
    const mockUser = {
      userId: 'user-1',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      address: '123 Green Street, Eco City, EC 12345',
      paymentMethodId: 'pm_1234567890'
    }

    dispatch({ type: 'SET_USER', payload: mockUser })

    // Mock subscriptions
    const mockSubscriptions = [
      {
        subscriptionId: 'sub-1',
        userId: 'user-1',
        orderFrequency: 'weekly',
        nextDeliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        isActive: true,
        createdAt: new Date(),
        items: [
          { productId: '1', quantity: 500, product: mockProducts[0] },
          { productId: '4', quantity: 1000, product: mockProducts[3] }
        ]
      }
    ]

    dispatch({ type: 'SET_SUBSCRIPTIONS', payload: mockSubscriptions })

    // Mock orders
    const mockOrders = [
      {
        orderId: 'order-1',
        userId: 'user-1',
        orderType: 'subscription',
        status: 'delivered',
        totalPrice: 25.50,
        deliveryAddress: '123 Green Street, Eco City, EC 12345',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        items: [
          { productId: '1', quantity: 500, priceAtPurchase: 10.00, product: mockProducts[0] },
          { productId: '4', quantity: 1000, priceAtPurchase: 15.50, product: mockProducts[3] }
        ]
      }
    ]

    dispatch({ type: 'SET_ORDERS', payload: mockOrders })

    // Mock containers
    const mockContainers = [
      {
        containerId: 'cont-1',
        productId: '1',
        serialNumber: 'GB001',
        currentStatus: 'with_customer',
        userId: 'user-1',
        product: mockProducts[0]
      },
      {
        containerId: 'cont-2',
        productId: '4',
        serialNumber: 'RB001',
        currentStatus: 'ready_for_pickup',
        userId: 'user-1',
        product: mockProducts[3]
      }
    ]

    dispatch({ type: 'SET_CONTAINERS', payload: mockContainers })
  }, [])

  const addToCart = (product, quantity) => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        productId: product.productId,
        product,
        quantity,
        addedAt: new Date()
      }
    })
  }

  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId })
  }

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { productId, quantity } })
    }
  }

  const createSubscription = (items, frequency) => {
    const newSubscription = {
      subscriptionId: `sub-${Date.now()}`,
      userId: state.user.userId,
      orderFrequency: frequency,
      nextDeliveryDate: new Date(Date.now() + (frequency === 'weekly' ? 7 : 30) * 24 * 60 * 60 * 1000),
      isActive: true,
      createdAt: new Date(),
      items
    }
    dispatch({ type: 'ADD_SUBSCRIPTION', payload: newSubscription })
    dispatch({ type: 'CLEAR_CART' })
    return newSubscription
  }

  const createOrder = (items, orderType = 'on-demand') => {
    const totalPrice = items.reduce((sum, item) => sum + (item.product.priceUnit * item.quantity), 0)
    const newOrder = {
      orderId: `order-${Date.now()}`,
      userId: state.user.userId,
      orderType,
      status: 'pending',
      totalPrice,
      deliveryAddress: state.user.address,
      createdAt: new Date(),
      items
    }
    dispatch({ type: 'ADD_ORDER', payload: newOrder })
    dispatch({ type: 'CLEAR_CART' })
    return newOrder
  }

  const value = {
    ...state,
    dispatch,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    createSubscription,
    createOrder
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}