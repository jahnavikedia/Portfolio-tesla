import { useRouter } from 'next/router'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function NavBar(){
  const router = useRouter()
  const isProjectsPage = router.pathname === '/projects'

  const links = [
    { href: '#about', label: 'About' },
    { href: '/experience', label: 'Experience' },
    { href: '#experiments', label: 'Experiments' },
    { href: '#contact', label: 'Collaborate' },
  ]

  // Smooth scroll to section
  const scrollToSection = (e, href) => {
    if (!isProjectsPage && href.startsWith('#')) {
      e.preventDefault()
      const id = href.substring(1)
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/home" className="font-bold tracking-wide text-bbtYellow hover:text-bbtYellow/80 transition-colors">
          BIG•BANG•PORTFOLIO
        </Link>
        <ul className="flex gap-6 text-sm text-white/80">
          {links.map(l => (
            <li key={l.href}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={isProjectsPage ? `/home${l.href}` : l.href}
                  onClick={(e) => scrollToSection(e, l.href)}
                  className="hover:text-bbtYellow transition-colors duration-200"
                >
                  {l.label}
                </Link>
              </motion.div>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
