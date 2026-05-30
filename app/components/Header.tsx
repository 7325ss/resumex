"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"

const Header = () => {
  const { data: session, status } = useSession()

  return (
    <motion.header
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full fixed top-0 z-50 bg-black bg-opacity-20 backdrop-blur-md"
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Link href="/" className="text-2xl font-bold gradient-text gradient-purple">
            ResumeX
          </Link>
        </motion.div>
        <nav>
          <ul className="flex space-x-6">
            {["Home", "Features","Process", "About", "Contact"].map((item) => (
              <motion.li key={item} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Link
                  href={`/${item.toLowerCase()}`}
                  className="text-white hover:gradient-text hover:gradient-blue transition-colors"
                >
                  {item}
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>
        {session ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => signOut()}
            className="gradient-button gradient-purple text-white px-4 py-2 rounded-full transition-all"
          >
            Log Out
          </motion.button>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="gradient-button gradient-purple text-white px-4 py-2 rounded-full transition-all"
          >
            <Link href="/login">Log In</Link>
          </motion.button>
        )}
      </div>
    </motion.header>
  )
}

export default Header

