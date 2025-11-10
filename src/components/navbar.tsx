import Link from 'next/link'
import { createClient } from '../../supabase/server'
import { Button } from './ui/button'
import UserProfile from './user-profile'
import { Mountain, Menu } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet'

export default async function Navbar() {
  const supabase = createClient()
  const { data: { user } } = await (await supabase).auth.getUser()

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/rentals', label: 'Rentals' },
    { href: '/services', label: 'Services' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <nav className="w-full border-b border-gray-100 bg-white/95 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6 py-5 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-gradient-to-br from-ice-blue to-navy p-2 rounded-xl group-hover:scale-105 transition-transform">
            <Mountain className="w-7 h-7 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-gray-900 leading-tight">EZ Rentals</span>
            <span className="text-sm text-gray-600 leading-tight">Ski & Snowboard</span>
          </div>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-700 hover:text-ice-blue font-medium transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-ice-blue group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </div>

        <div className="hidden md:flex gap-3 items-center">
          {user ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost" className="text-gray-700">Dashboard</Button>
              </Link>
              {user.email?.includes('admin') && (
                <Link href="/admin">
                  <Button variant="outline" className="border-gray-300">Admin</Button>
                </Link>
              )}
              <UserProfile />
            </>
          ) : (
            <>
              <Link href="/sign-in">
                <Button variant="ghost" className="text-gray-700">Sign In</Button>
              </Link>
              <Link href="/rentals">
                <Button className="bg-gradient-to-r from-warm-orange to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-md hover:shadow-lg transition-all">
                  Book Your Gear
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent className="bg-white">
            <div className="flex flex-col gap-6 mt-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-lg font-medium text-gray-700 hover:text-ice-blue transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t pt-6 flex flex-col gap-3">
                {user ? (
                  <>
                    <Link href="/dashboard">
                      <Button className="w-full" variant="outline">Dashboard</Button>
                    </Link>
                    {user.email?.includes('admin') && (
                      <Link href="/admin">
                        <Button className="w-full" variant="outline">Admin</Button>
                      </Link>
                    )}
                    <UserProfile />
                  </>
                ) : (
                  <>
                    <Link href="/sign-in">
                      <Button className="w-full" variant="outline">Sign In</Button>
                    </Link>
                    <Link href="/rentals">
                      <Button className="w-full bg-gradient-to-r from-warm-orange to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white">
                        Book Your Gear
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}