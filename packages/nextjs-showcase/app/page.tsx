'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-[10px] opacity-50">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full mix-blend-multiply filter blur-xl animate-pulse"
              style={{
                background: `radial-gradient(circle, ${
                  i % 3 === 0 ? 'rgba(139, 92, 246, 0.3)' : 
                  i % 3 === 1 ? 'rgba(236, 72, 153, 0.3)' : 
                  'rgba(59, 130, 246, 0.3)'
                })`,
                width: `${Math.random() * 400 + 200}px`,
                height: `${Math.random() * 400 + 200}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 10 + 10}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="container mx-auto px-6 py-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🎲</span>
              </div>
              <span className="text-2xl font-bold text-white">Fortune Cipher</span>
            </div>
            <Link
              href="/dapp"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Launch App
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="container mx-auto px-6 py-20 text-center">
          <div className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Predict the Future,
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Keep Your Secrets
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Experience the world's first privacy-preserving prediction platform powered by Fully Homomorphic Encryption. 
              Your predictions remain encrypted from submission to verification.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/dapp"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-lg rounded-full font-bold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105"
              >
                Start Predicting
              </Link>
              <a
                href="#how-it-works"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white text-lg rounded-full font-bold hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                Learn More
              </a>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-6 py-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Why Fortune Cipher?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔒',
                title: 'True Privacy',
                description: 'Your predictions are encrypted end-to-end using FHE. No one can see your choices, not even us.',
              },
              {
                icon: '⚡',
                title: 'Instant Verification',
                description: 'Results are computed on encrypted data without decryption. Fair and transparent.',
              },
              {
                icon: '🌐',
                title: 'Decentralized',
                description: 'Built on Ethereum with FHEVM. No central authority, no data leaks.',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className={`bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300 transform hover:-translate-y-2 ${
                  mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="container mx-auto px-6 py-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            How It Works
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                step: '01',
                title: 'Make Your Prediction',
                description: 'Choose Odd or Even. Your choice is immediately encrypted in your browser using FHE.',
              },
              {
                step: '02',
                title: 'Submit to Blockchain',
                description: 'Your encrypted prediction is sent to the smart contract on Ethereum. Still encrypted.',
              },
              {
                step: '03',
                title: 'FHE Magic Happens',
                description: 'The contract compares your encrypted guess with the encrypted answer - without ever decrypting either!',
              },
              {
                step: '04',
                title: 'Decrypt Your Result',
                description: 'Only you can decrypt the result. Win or lose, your prediction stays private forever.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex gap-6 bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 ${
                  mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {item.step}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-lg rounded-3xl p-12 border border-purple-500/20">
            <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-8">
              Powered by Cutting-Edge Technology
            </h2>
            <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto mb-12">
              Fortune Cipher leverages <strong className="text-purple-400">FHEVM (Fully Homomorphic Encryption Virtual Machine)</strong> on Ethereum,
              enabling computations on encrypted data without ever exposing the underlying information.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['FHEVM v0.9', 'Ethereum', 'Zero-Knowledge Proofs', 'FHE Cryptography'].map((tech, i) => (
                <span
                  key={i}
                  className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-full border border-white/20 font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-6 py-20 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Ready to Test Your Luck?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join the future of privacy-preserving predictions. No registration required.
          </p>
          <Link
            href="/dapp"
            className="inline-block px-12 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xl rounded-full font-bold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105"
          >
            Launch App Now
          </Link>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-6 py-12 border-t border-white/10">
          <div className="text-center text-gray-400">
            <p className="mb-4">
              Built with <span className="text-red-500">❤️</span> using FHEVM v0.9 on Ethereum Sepolia
            </p>
            <p className="text-sm">
              © 2024 Fortune Cipher. Privacy-First Predictions.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export const dynamic = 'force-dynamic';
