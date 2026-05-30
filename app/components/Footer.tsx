"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Facebook, Twitter, Linkedin } from "lucide-react"

const Footer = () => {
  return (
    <footer className="text-white py-12 border-t border-white border-opacity-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 gradient-text gradient-purple">ResumeX</h3>
            <p className="text-gray-300">Effortless resume extraction for professionals.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 gradient-text gradient-blue">Quick Links</h4>
            <ul className="space-y-2">
              {["Privacy Policy", "Terms of Service", "Help Center"].map((item) => (
                <motion.li key={item} whileHover={{ x: 5 }}>
                  <Link
                    href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-gray-300 hover:gradient-text hover:gradient-indigo transition-colors"
                  >
                    {item}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 gradient-text gradient-indigo">Connect With Us</h4>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Linkedin].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ y: -5 }}
                  className="text-gray-300 hover:gradient-text hover:gradient-purple transition-colors"
                >
                  <Icon size={24} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white border-opacity-20 mt-8 pt-8 text-center">
          <p className="text-gray-300">&copy; {new Date().getFullYear()} ResumeX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

