'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ownerInfo } from '@/lib/data';

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const milestones = [
    { year: '2014', title: 'Business Started', desc: 'Began selling supplements from our village' },
    { year: '2016', title: 'First Store', desc: 'Opened our first physical store' },
    { year: '2019', title: 'Online Expansion', desc: 'Started online ordering and delivery' },
    { year: '2022', title: '5000+ Customers', desc: 'Reached milestone of 5000+ happy customers' },
  ];

  const values = [
    { icon: '🎯', title: 'Quality First', desc: 'We never compromise on product quality', color: 'from-orange-500 to-amber-500' },
    { icon: '🤝', title: 'Trust & Integrity', desc: 'Building lasting relationships with customers', color: 'from-green-500 to-emerald-500' },
    { icon: '💎', title: 'Authentic Products', desc: '100% genuine supplements guaranteed', color: 'from-purple-500 to-pink-500' },
    { icon: '🌟', title: 'Customer Satisfaction', desc: 'Your happiness is our priority', color: 'from-cyan-500 to-blue-500' },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-purple-500/10"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <span className="inline-block px-4 py-2 rounded-full bg-orange-500/20 text-orange-400 text-sm font-semibold mb-4">
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6">
              Our{' '}
              <span className="bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Story
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A decade of dedication to providing premium quality food supplements across Pakistan.
            </p>
          </div>
        </div>
      </section>

      {/* Owner Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className={`relative transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 via-pink-500/30 to-purple-500/30 rounded-3xl animate-pulse"></div>
                <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-white/10">
                  <Image
                    src="/n5.jpeg"
                    alt={ownerInfo.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                </div>

                {/* Decorative */}
                <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%]">
                  <div className="absolute inset-0 border-2 border-dashed border-orange-500/20 rounded-full animate-rotate-slow"></div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className={`transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <span className="inline-block px-4 py-2 rounded-full bg-purple-500/20 text-purple-400 text-sm font-semibold mb-4">
                Meet the Owner
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
                {ownerInfo.name}
              </h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                With a passion for health and fitness, I started this business with a simple mission: to provide authentic, high-quality supplements to my community. Over the years, this mission has grown to serve thousands of customers across Pakistan.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed">
                I believe that everyone deserves access to genuine products that can help them achieve their fitness goals. That&apos;s why I personally ensure that every product we sell meets the highest standards of quality and authenticity.
              </p>

              {/* Contact Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-500/10 to-purple-500/10 border border-white/10">
                <h3 className="text-lg font-bold text-white mb-4">Get in Touch</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <a href={`tel:${ownerInfo.phone}`} className="text-white font-medium hover:text-orange-400 transition-colors">
                      {ownerInfo.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center">
                      <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <a href={`mailto:${ownerInfo.email}`} className="text-white font-medium text-sm hover:text-orange-400 transition-colors break-all">
                      {ownerInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                      <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <span className="text-white font-medium text-sm">{ownerInfo.fullAddress}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/5 to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-green-500/20 text-green-400 text-sm font-semibold mb-4">
              Our Values
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              What We{' '}
              <span className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Stand For
              </span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-transparent transition-all duration-300 hover:-translate-y-2 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                <div className="relative">
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-gray-400 text-sm">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-purple-500/20 text-purple-400 text-sm font-semibold mb-4">
              Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Milestones{' '}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                Achieved
              </span>
            </h2>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 via-pink-500 to-purple-500 hidden md:block"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 inline-block">
                      <span className="text-4xl font-black bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
                        {milestone.year}
                      </span>
                      <h3 className="text-xl font-bold text-white mt-2">{milestone.title}</h3>
                      <p className="text-gray-400 mt-1">{milestone.desc}</p>
                    </div>
                  </div>
                  <div className="relative hidden md:block">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 ring-4 ring-black"></div>
                  </div>
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-pink-500/10 to-purple-500/10"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Browse our products and take the first step towards your fitness goals.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 text-white font-bold text-lg hover:shadow-2xl hover:shadow-orange-500/30 transition-all hover:-translate-y-1"
          >
            Browse Products
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}