'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from './ui/button';
import UserProfile from './user-profile';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';

export default function NavbarClient({ user, navLinks }: { user: any; navLinks: any[] }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`w-full border-b border-ice-blue/20 sticky top-0 z-50 shadow-sm transition-all duration-300 ${
      scrolled 
        ? 'bg-white/90 backdrop-blur-md backdrop-saturate-150' 
        : 'bg-white'
    }`}>
      <div className="container mx-auto px-6 py-5 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="group-hover:scale-105 transition-transform">
            <img 
              src="https://dhgf5mcbrms62.cloudfront.net/118913541/header-sVxYY6/Jkw4Xjw-200x200.png" 
              alt="ROCKY MOUNTAIN SKI+ SPORT Logo" 
              className="w-12 h-12 object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-gray-900 leading-tight">ROCKY MOUNTAIN</span>
            <span className="text-sm text-gray-600 leading-tight">SKI+ SPORT</span>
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
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-ice-blue to-navy group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </div>

        <div className="hidden md:flex gap-3 items-center">
          {user ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost" className="text-gray-700 hover:text-ice-blue">Dashboard</Button>
              </Link>
              {user.email?.includes('admin') && (
                <Link href="/admin">
                  <Button variant="outline" className="border-gray-300 hover:border-ice-blue">Admin</Button>
                </Link>
              )}
              <UserProfile />
            </>
          ) : (
            <>
              <Link href="/sign-in">
                <Button variant="ghost" className="text-gray-700 hover:text-ice-blue">Sign In</Button>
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
  );
}

