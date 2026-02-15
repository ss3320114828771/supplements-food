'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// Mock Data for Cart
const initialCartItems = [
  { id: 1, name: 'Premium Whey Protein', price: 4999, quantity: 1, image: '/n1.jpeg' },
  { id: 2, name: 'Mass Gainer Complex', price: 6499, quantity: 2, image: '/n2.jpeg' },
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems);

  const updateQuantity = (id: number, type: 'inc' | 'dec') => {
    setCartItems(items =>
      items.map(item => {
        if (item.id === id) {
          const newQty = type === 'inc' ? item.quantity + 1 : Math.max(0, item.quantity - 1);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0)
    );
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 3000 ? 0 : 250;
  const total = subtotal + shipping;

  return (
    <div className="relative min-h-screen overflow-hidden py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Your{' '}
            <span className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Shopping Cart
            </span>
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
            <p className="text-gray-400 mb-6">Looks like you haven't added anything to your cart yet.</p>
            <Link href="/products" className="btn-primary">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="font-bold text-white">{item.name}</h3>
                    <p className="text-sm text-gray-400">Rs. {item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <button className="text-red-400 hover:text-red-300 text-sm">Remove</button>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, 'dec')}
                        className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-white font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 'inc')}
                        className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 space-y-6">
                <h2 className="text-xl font-bold text-white">Order Summary</h2>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? <span className="text-green-400">FREE</span> : `Rs. ${shipping}`}</span>
                  </div>
                  <div className="h-px bg-white/10"></div>
                  <div className="flex justify-between text-xl font-bold text-white">
                    <span>Total</span>
                    <span>Rs. {total.toLocaleString()}</span>
                  </div>
                </div>

                <button className="w-full py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold text-lg hover:shadow-2xl hover:shadow-green-500/30 transition-all hover:-translate-y-1">
                  Proceed to Checkout
                </button>

                <p className="text-xs text-center text-gray-500">We accept Cash on Delivery across Pakistan</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}