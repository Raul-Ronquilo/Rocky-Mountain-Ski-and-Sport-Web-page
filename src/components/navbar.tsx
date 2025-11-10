import { createClient } from '../../supabase/server'
import NavbarClient from './NavbarClient'

export default async function Navbar() {
  const supabase = createClient()
  const { data: { user } } = await (await supabase).auth.getUser()

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/rentals', label: 'Rentals' },
    { href: '/services', label: 'Services' },
    { href: '/contact', label: 'Contact' },
  ]

  return <NavbarClient user={user} navLinks={navLinks} />
}