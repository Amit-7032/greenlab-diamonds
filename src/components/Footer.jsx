import React from 'react'
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Gem } from 'lucide-react'

export default function Footer() {
  return (
    <footer className='bg-gray-900 text-gray-300 mt-12'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12'>
        {/* Main Footer Content */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8'>
          {/* Company Info */}
          <div>
            <div className='flex items-center gap-2 mb-4'>
              <Gem className='w-6 h-6 text-indigo-400' />
              <h3 className='text-xl font-bold text-white'>Greenlab Diamonds</h3>
            </div>
            <p className='text-sm text-gray-400 mb-4'>
              Leading manufacturer of lab-grown diamonds from Ichapore, Surat. Crafting sustainable elegance with IGI certified quality.
            </p>
            <div className='flex gap-3'>
              <a href='#' className='text-gray-400 hover:text-indigo-400 transition-colors' aria-label='Facebook'>
                <Facebook className='w-5 h-5' />
              </a>
              <a href='#' className='text-gray-400 hover:text-indigo-400 transition-colors' aria-label='Instagram'>
                <Instagram className='w-5 h-5' />
              </a>
              <a href='#' className='text-gray-400 hover:text-indigo-400 transition-colors' aria-label='Twitter'>
                <Twitter className='w-5 h-5' />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className='text-white font-semibold mb-4 text-sm uppercase tracking-wider'>Quick Links</h4>
            <ul className='space-y-2 text-sm'>
              <li><a href='#' className='hover:text-indigo-400 transition-colors'>About Us</a></li>
              <li><a href='#' className='hover:text-indigo-400 transition-colors'>Lab-Grown Diamonds</a></li>
              <li><a href='#' className='hover:text-indigo-400 transition-colors'>Quality Assurance</a></li>
              <li><a href='#' className='hover:text-indigo-400 transition-colors'>Sustainability</a></li>
              <li><a href='#' className='hover:text-indigo-400 transition-colors'>IGI Certification</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className='text-white font-semibold mb-4 text-sm uppercase tracking-wider'>Customer Service</h4>
            <ul className='space-y-2 text-sm'>
              <li><a href='#' className='hover:text-indigo-400 transition-colors'>Contact Us</a></li>
              <li><a href='#' className='hover:text-indigo-400 transition-colors'>Shipping Info</a></li>
              <li><a href='#' className='hover:text-indigo-400 transition-colors'>Returns</a></li>
              <li><a href='#' className='hover:text-indigo-400 transition-colors'>FAQ</a></li>
              <li><a href='#' className='hover:text-indigo-400 transition-colors'>Track Order</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className='text-white font-semibold mb-4 text-sm uppercase tracking-wider'>Get in Touch</h4>
            <ul className='space-y-3 text-sm'>
              <li className='flex items-start gap-2'>
                <MapPin className='w-4 h-4 mt-0.5 flex-shrink-0 text-indigo-400' />
                <span>Ichapore, Surat, Gujarat, India</span>
              </li>
              <li className='flex items-center gap-2'>
                <Phone className='w-4 h-4 flex-shrink-0 text-indigo-400' />
                <a href='tel:+919876543210' className='hover:text-indigo-400 transition-colors'>+91 98765 43210</a>
              </li>
              <li className='flex items-center gap-2'>
                <Mail className='w-4 h-4 flex-shrink-0 text-indigo-400' />
                <a href='mailto:contact@greenlabdiamonds.com' className='hover:text-indigo-400 transition-colors'>contact@greenlabdiamonds.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='border-t border-gray-800 pt-6 sm:pt-8'>
          <div className='flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400'>
            <p>© {new Date().getFullYear()} Greenlab Diamonds. All rights reserved.</p>
            <div className='flex gap-6'>
              <a href='#' className='hover:text-indigo-400 transition-colors'>Privacy Policy</a>
              <a href='#' className='hover:text-indigo-400 transition-colors'>Terms of Service</a>
              <a href='#' className='hover:text-indigo-400 transition-colors'>Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
